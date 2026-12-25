#include "buzzer.h"
#include "config.h"
#include <Preferences.h>
#include <freertos/FreeRTOS.h>
#include <freertos/task.h>
#include <freertos/queue.h>

// arduino-esp32 2.x (platform espressif32@6.10.0): LEDC-API ledcSetup/ledcAttachPin/ledcWriteTone.
#define BUZZER_LEDC_CHANNEL 7
#define BUZZER_QUEUE_LEN    4

// Whitelist: freie, nutzbare Pins. Ausgeschlossen: Strapping, Flash/PSRAM, reine Eingaenge,
// UART0, USB (S3), I2C (Display/PN532). Zusaetzlich wird gegen die Konstanten in config.cpp gefiltert.
#if CONFIG_IDF_TARGET_ESP32S3
// GPIO3 ist zwar ein Strapping-Pin, waehlt aber nur die JTAG-Quelle und das nur bei gebrannter
// eFuse STRAP_JTAG_SEL. Auf den Boot-Modus hat er keinen Einfluss, daher erlaubt.
static const int8_t PIN_CANDIDATES[] = {1, 2, 3, 4, 10, 11, 12, 13, 14, 17, 18, 21, 38, 39, 40, 41, 42, 47};
#define I2C_SDA_PIN 8
#define I2C_SCL_PIN 9
#else
static const int8_t PIN_CANDIDATES[] = {4, 13, 14, 18, 19, 23, 26, 27};
#define I2C_SDA_PIN 21
#define I2C_SCL_PIN 22
#endif

static int8_t allowedPins[sizeof(PIN_CANDIDATES)];
static size_t allowedCount = 0;

static bool pinInUse(int p) {
    return p == PN532_IRQ || p == PN532_RESET || p == LOADCELL_DOUT_PIN ||
           p == LOADCELL_SCK_PIN || p == TTP223_PIN || p == I2C_SDA_PIN || p == I2C_SCL_PIN;
}

static void buildAllowed() {
    allowedCount = 0;
    for (size_t i = 0; i < sizeof(PIN_CANDIDATES); i++) {
        if (!pinInUse(PIN_CANDIDATES[i])) allowedPins[allowedCount++] = PIN_CANDIDATES[i];
    }
}

size_t buzzerAllowedPins(const int8_t** pins) { *pins = allowedPins; return allowedCount; }

bool buzzerIsPinAllowed(int pin) {
    for (size_t i = 0; i < allowedCount; i++) if (allowedPins[i] == pin) return true;
    return false;
}

BuzzerConfig buzzerConfig;

static const char* EVENT_KEYS[BEEP_EVENT_COUNT] = {"tag", "weight", "error", "write", "writeError", "writeNoTag"};
const char* buzzerEventKey(BuzzerEvent e) { return EVENT_KEYS[e]; }

static void setDefaults(BuzzerConfig& c) {
    c.enabled = false;
    c.pin = -1;
    c.ev[BEEP_TAG_DETECTED] = {true, 1, 3000, 80, 60};
    c.ev[BEEP_WEIGHT_SENT]  = {true, 2, 3000, 80, 60};
    c.ev[BEEP_ERROR]        = {true, 1, 800, 600, 100};
    c.ev[BEEP_WRITE_OK]     = {true, 1, 3500, 300, 60};
    c.ev[BEEP_WRITE_ERROR]  = {true, 5, 2000, 60, 50};
    c.ev[BEEP_WRITE_NO_TAG] = {true, 3, 2500, 60, 80};  // 3 kurze Piepser
}

void buzzerClamp(BuzzerEventCfg& c) {
    c.count      = constrain(c.count, 1, 5);
    c.freq       = constrain(c.freq, 500, 5000);
    c.durationMs = constrain(c.durationMs, 30, 1000);
    c.pauseMs    = constrain(c.pauseMs, 30, 1000);
}

struct BeepJob { int8_t pin; uint8_t count; uint16_t freq; uint16_t durationMs; uint16_t pauseMs; };
static QueueHandle_t beepQueue = nullptr;

static void buzzerTask(void*) {
    BeepJob j;
    for (;;) {
        if (xQueueReceive(beepQueue, &j, portMAX_DELAY) != pdTRUE) continue;
        ledcSetup(BUZZER_LEDC_CHANNEL, j.freq, 8);
        ledcAttachPin(j.pin, BUZZER_LEDC_CHANNEL);
        for (uint8_t i = 0; i < j.count; i++) {
            ledcWriteTone(BUZZER_LEDC_CHANNEL, j.freq);
            vTaskDelay(pdMS_TO_TICKS(j.durationMs));
            ledcWriteTone(BUZZER_LEDC_CHANNEL, 0);
            if (i + 1 < j.count) vTaskDelay(pdMS_TO_TICKS(j.pauseMs));
        }
        // Pin nach jedem Ton freigeben (Pinwechsel ohne Neustart, Leitung bleibt stromlos)
        ledcDetachPin(j.pin);
        pinMode(j.pin, INPUT);
    }
}

static bool enqueue(int pin, const BuzzerEventCfg& c) {
    if (!beepQueue) return false;
    BeepJob j = {(int8_t)pin, c.count, c.freq, c.durationMs, c.pauseMs};
    return xQueueSend(beepQueue, &j, 0) == pdTRUE;  // bei voller Queue verwerfen
}

void buzzerPlay(BuzzerEvent e) {
    if (!buzzerConfig.enabled || buzzerConfig.pin < 0 || e >= BEEP_EVENT_COUNT) return;
    const BuzzerEventCfg& c = buzzerConfig.ev[e];
    if (!c.enabled) return;
    enqueue(buzzerConfig.pin, c);
}

bool buzzerTest(int pin, const BuzzerEventCfg& cfg) {
    if (!buzzerIsPinAllowed(pin)) return false;
    BuzzerEventCfg c = cfg;
    buzzerClamp(c);
    return enqueue(pin, c);
}

static void parseEvent(JsonVariantConst v, BuzzerEventCfg& c) {
    if (!v.is<JsonObjectConst>()) return;
    if (v["enabled"].is<bool>())      c.enabled = v["enabled"].as<bool>();
    if (v["count"].is<int>())         c.count = constrain(v["count"].as<int>(), 1, 5);
    if (v["freq"].is<int>())          c.freq = constrain(v["freq"].as<int>(), 500, 5000);
    if (v["durationMs"].is<int>())    c.durationMs = constrain(v["durationMs"].as<int>(), 30, 1000);
    if (v["pauseMs"].is<int>())       c.pauseMs = constrain(v["pauseMs"].as<int>(), 30, 1000);
    buzzerClamp(c);
}

static void applyJson(JsonVariantConst d, BuzzerConfig& cfg) {
    if (d["enabled"].is<bool>()) cfg.enabled = d["enabled"].as<bool>();
    if (d["pin"].is<int>()) cfg.pin = (int8_t)d["pin"].as<int>();
    for (int i = 0; i < BEEP_EVENT_COUNT; i++) parseEvent(d["events"][EVENT_KEYS[i]], cfg.ev[i]);
}

void buzzerConfigToJson(JsonObject o) {
    o["enabled"] = buzzerConfig.enabled;
    o["pin"] = buzzerConfig.pin;
    JsonArray arr = o["allowedPins"].to<JsonArray>();
    for (size_t i = 0; i < allowedCount; i++) arr.add(allowedPins[i]);
    JsonObject evs = o["events"].to<JsonObject>();
    for (int i = 0; i < BEEP_EVENT_COUNT; i++) {
        JsonObject e = evs[EVENT_KEYS[i]].to<JsonObject>();
        e["enabled"] = buzzerConfig.ev[i].enabled;
        e["count"] = buzzerConfig.ev[i].count;
        e["freq"] = buzzerConfig.ev[i].freq;
        e["durationMs"] = buzzerConfig.ev[i].durationMs;
        e["pauseMs"] = buzzerConfig.ev[i].pauseMs;
    }
}

// Uebernimmt Werte aus JSON (Teilmengen erlaubt), klemmt, prueft Pin, speichert.
bool buzzerSaveConfig(const BuzzerConfig& in) {
    BuzzerConfig c = in;
    for (int i = 0; i < BEEP_EVENT_COUNT; i++) buzzerClamp(c.ev[i]);
    if (!buzzerIsPinAllowed(c.pin)) { c.pin = -1; if (c.enabled) return false; }
    buzzerConfig = c;
    JsonDocument doc;
    JsonObject o = doc.to<JsonObject>();
    buzzerConfigToJson(o);
    o.remove("allowedPins");
    String s;
    serializeJson(doc, s);
    Preferences p;
    p.begin(NVS_NAMESPACE_SETTINGS, false);
    p.putString(NVS_KEY_BUZZER_CFG, s);
    p.end();
    return true;
}

void buzzerInit() {
    buildAllowed();
    setDefaults(buzzerConfig);
    Preferences p;
    p.begin(NVS_NAMESPACE_SETTINGS, true);
    String s = p.getString(NVS_KEY_BUZZER_CFG, "");
    p.end();
    if (s.length() > 0) {
        JsonDocument doc;
        if (!deserializeJson(doc, s)) applyJson(doc.as<JsonVariantConst>(), buzzerConfig);
    }
    // Gespeicherter Pin nicht (mehr) in der Whitelist: ignorieren, Buzzer aus
    if (!buzzerIsPinAllowed(buzzerConfig.pin)) { buzzerConfig.pin = -1; buzzerConfig.enabled = false; }
    beepQueue = xQueueCreate(BUZZER_QUEUE_LEN, sizeof(BeepJob));
    if (beepQueue) xTaskCreate(buzzerTask, "buzzer", 2048, nullptr, 1, nullptr);
}
