#ifndef BUZZER_H
#define BUZZER_H

#include <Arduino.h>
#include <ArduinoJson.h>

// Optionaler passiver Piezo-Summer (Piezo-Plaettchen direkt GPIO -> Piezo -> GND).
// Alle Aufrufe sind nicht blockierend: Toene laufen in einem eigenen Task.

enum BuzzerEvent : uint8_t {
    BEEP_TAG_DETECTED = 0,
    BEEP_WEIGHT_SENT  = 1,
    BEEP_ERROR        = 2,
    BEEP_WRITE_OK     = 3,
    BEEP_WRITE_ERROR  = 4,
    BEEP_WRITE_NO_TAG = 5,
    BEEP_EVENT_COUNT  = 6
};

struct BuzzerEventCfg {
    bool     enabled;
    uint8_t  count;       // 1..5
    uint16_t freq;        // 500..5000 Hz
    uint16_t durationMs;  // 30..1000
    uint16_t pauseMs;     // 30..1000
};

struct BuzzerConfig {
    bool enabled;
    int8_t pin;           // -1 = keiner
    BuzzerEventCfg ev[BEEP_EVENT_COUNT];
};

extern BuzzerConfig buzzerConfig;

void buzzerInit();                          // NVS laden, Task starten
void buzzerPlay(BuzzerEvent e);             // Ereignis mit gespeicherten Werten (non-blocking)
bool buzzerTest(int pin, const BuzzerEventCfg& cfg);  // Hoerprobe mit uebergebenen Werten
bool buzzerIsPinAllowed(int pin);
size_t buzzerAllowedPins(const int8_t** pins);        // Whitelist fuer dieses Target
void buzzerClamp(BuzzerEventCfg& c);
bool buzzerSaveConfig(const BuzzerConfig& cfg);       // klemmt, prueft Pin, speichert in NVS
void buzzerConfigToJson(JsonObject o);
const char* buzzerEventKey(BuzzerEvent e);            // "tag" | "weight" | "error" | "write" | "writeError" | "writeNoTag"

#endif
