# FilaMan - Filament Management System

⚠️ **Wichtig: Ab Version 3.0.0 erfordert dieses System das [FilaMan-System](https://github.com/Fire-Devils/filaman-system) Backend. Frühere direkte Integrationen (Spoolman, MQTT, Bambu Lab) wurden in das zentrale FilaMan-System verschoben.**

FilaMan ist ein Werkzeug zur Filamentverwaltung für den 3D-Druck. Es verwendet ESP32-Hardware zur Gewichtsmessung und Verwaltung von NFC-Tags.
Benutzer können Filamentspulen verwalten und das Gerät über eine Weboberfläche konfigurieren.
Das System integriert sich nahtlos in das [FilaMan-System](https://github.com/Fire-Devils/filaman-system).

**NEU ab 3.3.1:** Eine abgespeckte Version ohne Waage ist ebenfalls möglich. Details finden sich unter [NFC-only Modus](docs/NFC-only_mode_de.md).

![FilaMan Smart Scale v2](./img/scale_v2.png)

## NEU: FilaMan Smart Scale v2

Die Waage hat ein komplett neues Gehäuse aus dem 3D-Drucker. Das Modell liegt in einem eigenen Repository:

- **Bauseite mit Bildern, Teilen, Druck und Aufbau:** [filaman.app/scale.de.html](https://www.filaman.app/scale.de.html)
- **3D-Dateien und CAD-Modell:** [FilaMan-Scale-Model](https://github.com/Fire-Devils/FilaMan-Scale-Model) (Druckdateien in [`export/`](https://github.com/Fire-Devils/FilaMan-Scale-Model/tree/main/export))
- **Schritt-für-Schritt-Bauanleitung:** [BAUANLEITUNG.md](https://github.com/Fire-Devils/FilaMan-Scale-Model/blob/main/BAUANLEITUNG.md)

Das ist neu:
- Wägezelle und HX711 sitzen hinten in einer eigenen Kammer, getrennt von ESP32, NFC-Leser und Display. Bei Bedarf kann sie auch abgeschirmt werden.
- Das NFC-Symbol auf dem 200-mm-Teller liegt direkt über dem PN532.
- Das OLED sitzt in einer kippbaren Walze am Tellerrand.
- Passend für ESP32 DevKit und ESP32-S3 DevKitC-1, optional mit Touch-Tara und Summer.
- Jedes Teil passt auf ein Druckbett mit 220 x 220 mm.

![Innenansicht der Waage v2](./img/scale_v2_inside.png)

Diese Firmware läuft auf der neuen und auf der bisherigen Waage. Die Dateien des bisherigen Gehäuses (v1) liegen weiterhin unter [`_3D Print Files`](./_3D%20Print%20Files/).


Weitere Bilder finden Sie im [img Ordner](/img/)
oder auf meiner Website: [FilaMan Website](https://www.filaman.app)
Deutsches Erklärvideo: [Youtube](https://youtu.be/uNDe2wh9SS8?si=b-jYx4I1w62zaOHU)
Discord Server: [https://discord.gg/my7Gvaxj2v](https://discord.gg/my7Gvaxj2v)

## NEU: Recycling Fabrik

<a href="https://www.recyclingfabrik.com" target="_blank">
    <img src="img/rf-logo.png" alt="Recycling Fabrik" width="200">
</a>

FilaMan wird von der [Recycling Fabrik](https://www.recyclingfabrik.com) unterstützt.
Die Recycling Fabrik wird in Kürze FilaMan-kompatible NFC-Tags auf ihren Spulen anbieten. Dies hat den Vorteil,
dass die Spulen automatisch erkannt und über die FilaMan-Waage direkt in das FilaMan-System importiert werden können.

**Was ist die Recycling Fabrik?**

Die Recycling Fabrik ist ein deutsches Unternehmen, das sich der Entwicklung und Herstellung von nachhaltigem 3D-Druck-Filament verschrieben hat.
Ihre Filamente bestehen zu 100 % aus recyceltem Material von Endkunden und aus der Industrie – für eine umweltbewusste und ressourcenschonende Zukunft.

Weitere Informationen und Produkte finden Sie hier: [www.recyclingfabrik.com](https://www.recyclingfabrik.com)

---

### Detailliertere Informationen zur Nutzung: [Wiki](https://github.com/ManuelW77/Filaman/wiki)

### ESP32 Hardware-Features
- **Gewichtsmessung:** Verwendung einer Wägezelle mit HX711-Verstärker für präzises Gewichts-Tracking.
- **NFC-Tag Lesen/Schreiben:** PN532-Modul zum Lesen und Schreiben von Filamentdaten auf NFC-Tags. Optionale Einstellung "NFC nur bei stabilem Gewicht" (Weboberfläche > Setup, standardmäßig aus) verringert Gewichtsschwankungen durch das NFC-Funkfeld.
- **OLED-Display:** Zeigt aktuelles Gewicht und Verbindungsstatus (WiFi, FilaMan-System) an.
- **WiFi-Konnektivität:** WiFiManager für einfache Netzwerkkonfiguration.
- **NFC-Tag NTAG213 NTAG215:** Verwendung von NTAG213, besser NTAG215 wegen ausreichendem Platz auf dem Tag.

### Weboberflächen-Features
- **Echtzeit-Updates:** WebSocket-Verbindung für Live-Datenaktualisierungen.
- **NFC-Tag-Verwaltung:**
	- Schreiben von Filamentdaten auf NFC-Tags.
	- Unterstützt automatische Spulenerkennung in kompatiblen Systemen.
- **FilaMan-System Integration:**
  - Synchronisierung der Spulendaten mit dem zentralen Backend.
  - Automatische Aktualisierung der Spulengewichte.
  - Verfolgung von NFC-Tag-Zuweisungen.

### Wenn Sie meine Arbeit unterstützen möchten, freue ich mich über einen Kaffee

<a href="https://www.buymeacoffee.com/manuelw" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" style="height: 30px !important;width: 108px !important;" ></a>

## Unterstützung von Hersteller-Tags

🎉 **Spannende Neuigkeiten!** FilaMan unterstützt jetzt **Hersteller-Tags** - NFC-Tags, die direkt von Filamentherstellern vorprogrammiert geliefert werden!

### Erster Hersteller-Partner: RecyclingFabrik

Wir freuen uns bekannt zu geben, dass [**RecyclingFabrik**](https://www.recyclingfabrik.de) der **erste Filamenthersteller** sein wird, der FilaMan unterstützt, indem er NFC-Tags im FilaMan-Format auf seinen Spulen anbietet!

**In Kürze:** RecyclingFabrik-Spulen werden NFC-Tags enthalten, die sich automatisch in Ihr FilaMan-System integrieren, wodurch eine manuelle Einrichtung entfällt und perfekte Kompatibilität gewährleistet wird.

### Funktionsweise von Hersteller-Tags

Wenn Sie einen Hersteller-NFC-Tag zum ersten Mal scannen:
1. **Automatische Markenerkennung:** FilaMan erkennt den Hersteller und erstellt die Marke im FilaMan-System.
2. **Erstellung des Filamenttyps:** Alle Materialspezifikationen werden automatisch hinzugefügt.
3. **Spulenregistrierung:** Ihre spezifische Spule wird mit korrektem Gewicht und Spezifikationen registriert.
4. **Zukünftige Schnellerkennung:** Nachfolgende Scans nutzen die Schnellerkennung für sofortige Gewichtsmessung.

**Für detaillierte technische Informationen:** [Dokumentation zu Hersteller-Tags](README_ManufacturerTags_EN.md) (Englisch)

### Vorteile für Benutzer
- ✅ **Keine manuelle Einrichtung** - Einfach scannen und wiegen.
- ✅ **Perfekte Datengenauigkeit** - Vom Hersteller verifizierte Spezifikationen.
- ✅ **Sofortige Integration** - Nahtlose Kompatibilität mit dem FilaMan-System.
- ✅ **Zukunftssicher** - Tags funktionieren mit jedem FilaMan-kompatiblen System.

## Detaillierte Funktionalität

### ESP32-Funktionalität
- **Benutzerinteraktionen:** Das OLED-Display bietet sofortiges Feedback zum Systemstatus, einschließlich Gewichtsmessungen und Verbindungsstatus.

### Weboberflächen-Funktionalität
- **Benutzerinteraktionen:** Die Weboberfläche ermöglicht es Benutzern, mit dem System zu interagieren, das Gerät zu konfigurieren und den Status zu überwachen.
- **UI-Elemente:** Enthält Formulare zur Registrierung, Schaltflächen für Waagenaktionen und Echtzeit-Statusanzeigen.

## Hardware-Anforderungen

### Komponenten (Affiliate-Links)
Schrauben, Einschmelzmuttern und weitere Kleinteile für die Waage v2 stehen in der [Bauanleitung](https://github.com/Fire-Devils/FilaMan-Scale-Model/blob/main/BAUANLEITUNG.md).

- **ESP32 Development Board:** Jede ESP32-Variante.
[Amazon Link](https://link.amazon/B002LWh97)
- **ESP32-S3 DevKitC-1 (Alternative):** Wird ebenfalls unterstützt.
[Amazon Link](https://link.amazon/B0iyICbmY)
- **5-kg-Wägezelle mit HX711-Verstärker:** Für die Gewichtsmessung. Die Waage v2 braucht einen Balken mit 80 x 12,7 x 12,7 mm.
[Amazon Link](https://amzn.to/4ja1KTe)
- **OLED 0,96 Zoll I2C weiß/gelbes Display:** 128x64 SSD1306.
[Amazon Link](https://link.amazon/B09x8jlN9)
- **PN532 NFC NXP RFID-Modul V3:** Für NFC-Tag-Operationen.
[Amazon Link](https://link.amazon/B0c9bx8Mk)
- **NFC-Tags NTAG213 NTAG215:** RFID-Tag.
[Amazon Link](https://amzn.to/3E071xO)
- **TTP223 Touch-Sensor (optional):** Für TARA per Knopfdruck/Berührung.
[Amazon Link](https://amzn.to/4hTChMK)
- **Summer Ø 12 mm (optional):** Für akustische Rückmeldung.
[Amazon Link](https://link.amazon/B08YwVKWN)


### Pin-Konfiguration
| Komponente         | ESP32 Pin | ESP32-S3 Pin |
|-------------------|-----------|--------------|
| HX711 DOUT        | 16        | 5            |
| HX711 SCK         | 17        | 6            |
| OLED SDA          | 21        | 8            |
| OLED SCL          | 22        | 9            |
| PN532 IRQ         | 32        | 15           |
| PN532 RESET       | 33        | 16           |
| PN532 SDA         | 21        | 8            |
| PN532 SCL         | 22        | 9            |
| TTP223 I/O        | 25        | 7            |

Die I2C-Pins sind die Arduino-Standardwerte des jeweiligen Chips und werden im Code nicht explizit gesetzt.

**!! ESP32-S3: GPIO19/GPIO20 nicht für den HX711 verwenden.** Das sind die nativen USB-Datenleitungen (D-/D+), die auf dem DevKitC-1 an der "USB"-Buchse liegen. Der HX711 wird dort nur unzuverlässig erkannt.

**!! ESP32-S3-Nachbauten: 5V-Pin vor dem Anschließen messen.** Bei manchen Boards ist der Pin („5V“ oder „5Vin“) ab Werk nur ein Eingang und führt am USB-Kabel nur etwa 2 V statt rund 5 V. Dann bei abgezogenem USB-Kabel die Lötpads „IN-OUT“ auf dem Board mit Lötzinn verbinden und erneut messen. Danach nie USB und eine externe 5-V-Versorgung gleichzeitig anschließen.

**!! Stellen Sie sicher, dass die DIP-Schalter am PN532 auf I2C eingestellt sind.**
**Verwenden Sie den 3V-Pin des ESP für den Touch-Sensor.**

**ESP32 DevKit:**

![Verkabelung ESP32](./img/wiring_esp32.png)

**ESP32-S3 DevKitC-1:**

![Verkabelung ESP32-S3](./img/wiring_esp32s3.png)

*Die Wägezelle wird an die meisten HX711-Module wie folgt angeschlossen:
E+ rot
E- schwarz
A- weiß
A+ grün*

### Optionaler Summer (Piezo)

Ein passives Piezo-Plättchen kann akustisch rückmelden (Tag erkannt, Gewicht gesendet, Fehler, Tag geschrieben, Schreibfehler, kein Tag gefunden). Direkt zwischen einen freien GPIO und GND anschließen, kein Widerstand nötig. Unter Setup > Buzzer aktivieren, einen GPIO aus der Liste wählen (nur freie, nutzbare Pins) und pro Ereignis Anzahl, Tonhöhe und Dauer einstellen; „Test“ spielt eine Hörprobe. Standardmäßig aus.

## Software-Abhängigkeiten

### ESP32-Bibliotheken
- `WiFiManager`: Netzwerkkonfiguration
- `ESPAsyncWebServer`: Webserver-Funktionalität
- `ArduinoJson`: JSON-Parsing und -Erstellung
- `Adafruit_PN532`: NFC-Funktionalität (Kopie in `lib/` mit ergänzter Methode `disableRFField()`)
- `Adafruit_SSD1306`: OLED-Display-Steuerung
- `HX711`: Kommunikation mit der Wägezelle

### Installation

## Voraussetzungen
- **Software:**
  - [PlatformIO](https://platformio.org/) in VS Code
  - [FilaMan-System](https://github.com/Fire-Devils/filaman-system) Instanz
- **Hardware:**
  - ESP32 Development Board
  - HX711 Wägezellenverstärker
  - Wägezelle (Gewichtssensor)
  - OLED-Display (128x64 SSD1306)
  - PN532 NFC-Modul
  - Verbindungskabel


### Schritt-für-Schritt-Installation
### Einfache Installation
1. **Gehen Sie zum [FilaMan Installer](https://www.filaman.app/installer.html)**

2. **Schließen Sie Ihr Gerät an und drücken Sie die Connect-Taste.**

3. **Wählen Sie Ihren Geräte-Port aus und drücken Sie Install.**

4. **Ersteinrichtung:**
    - Verbinden Sie sich mit dem "FilaMan" WiFi-Access-Point.
    - Konfigurieren Sie die WiFi-Einstellungen über das Captive Portal.
    - Greifen Sie über `http://filaman.local` oder die IP-Adresse auf die Weboberfläche zu.

### Selbst kompilieren
1. **Repository klonen:**
    ```bash
    git clone https://github.com/ManuelW77/Filaman-System-esp32.git
    cd Filaman-System-esp32
    ```
2. **Abhängigkeiten installieren:**
    ```bash
    pio lib install
    ```
3. **ESP32 flashen:**
    ```bash
    pio run --target upload
    ```
4. **Ersteinrichtung:**
    - Verbinden Sie sich mit dem "FilaMan" WiFi-Access-Point.
    - Konfigurieren Sie die WiFi-Einstellungen über das Captive Portal.
    - Greifen Sie über `http://filaman.local` oder die IP-Adresse auf die Weboberfläche zu.

### Releases: changelog.json
Jedes Release braucht einen Eintrag in `changelog.json` (Repo-Root). FilaMan zeigt die Datei vom `main`-Branch als Update-Hinweise an.

- Änderungen laufend im obersten Block `UNRELEASED` eintragen, in `de` und `en` (gleiche Anzahl und Reihenfolge).
- `release.sh` erledigt das Umbenennen automatisch: Der `UNRELEASED`-Block wird zur neuen Version mit dem heutigen Datum, darüber entsteht ein neuer leerer `UNRELEASED`-Block. Es bricht ab, wenn `UNRELEASED` leer ist oder `de`/`en` unterschiedlich lang sind. Wer den Tag von Hand setzt, ruft vorher `python3 scripts/release_changelog.py 4.2.3` auf (optional `--date YYYY-MM-DD`).
- Erlaubte `type`-Werte: `feature`, `fix`, `improvement`, `change`, `breaking`, `security`, `removed`, `warning`.
- Prüfen: `python3 scripts/check_changelog.py v4.2.3`
- Der Release-Workflow bricht ab, wenn diese Prüfung fehlschlägt.

## Updates per WLAN (OTA)

Am FilaMan-Server registrierte Geräte holen Firmware-Updates direkt vom Server, ohne Kabel.

- **Ablauf:** 3 min (+ 0-30 s Zufall) nach der ersten Verbindung und danach alle 6 h (+ 0-30 min Zufall) fragt das Gerät `GET /api/v1/devices/firmware/latest?project=<Projekt>`. Bietet der Server eine andere Version an, lädt das Gerät sie herunter, prüft Größe und SHA-256 sowie die Projektkennung im Image, installiert sie und startet neu. Solange ein manueller Upload, ein NFC-Schreibvorgang, eine Kalibrierung oder ein Wiegevorgang läuft, wird nichts installiert; das Gerät versucht es später erneut. Schlägt der Download fehl oder ist der Server nicht erreichbar, versucht es das Gerät nach 1 min erneut (bis zu 3-mal hintereinander). Meldet der Server im Heartbeat eine neue Version (`firmware_update`), prüft das Gerät sofort, also innerhalb von etwa einer Minute; höchstens einmal pro Version bzw. alle 30 min.
- **Projektkennungen:** `filaman-scale-esp32` (ESP32) und `filaman-scale-esp32s3` (ESP32-S3). Sie stehen in jedem Image als `FMFWINFO1:project=...;version=...;`; der Server liest Projekt und Version nur aus diesem Marker, das Gerät lehnt Images eines anderen Projekts ab.
- **Sicherheit:** Der Download-Pfad muss mit `/api/v1/devices/firmware/` beginnen, Redirects werden nie verfolgt, der Geräte-Token geht also nur an den eigenen FilaMan-Server.
- **Rollback:** Der Arduino-Bootloader hat keinen Hardware-Rollback, daher übernimmt die Firmware das in Software. Nach einem Update muss die neue Firmware innerhalb von 300 s mit WLAN-Verbindung eine 2xx-Antwort vom Server erhalten (Heartbeat, Bericht oder Manifest; Zeit ohne WLAN zählt nicht) und darf nicht öfter als 3-mal neu starten, sonst schaltet das Gerät auf die vorige Firmware zurück und meldet `rolled_back`. Eine zurückgerollte Version wird nicht automatisch erneut installiert. Nicht registrierte Geräte bestätigen sofort.
- **Sicherheit:** Die Images sind nicht signiert. Die Waage prüft nur den SHA-256 aus der Server-Antwort und die Projektkennung. Wer im selben Netz den Verkehr zum FilaMan-Server fälschen kann (vor allem bei `http://`), könnte eigene Firmware unterschieben. Das gilt genauso für den manuellen Upload über die Weboberfläche der Waage. FilaMan und die Waagen daher nur im eigenen, vertrauenswürdigen Netz betreiben, nicht öffentlich erreichbar machen.
- **Weboberfläche:** Sie ist Teil des Firmware-Images (kein separates Website-/LittleFS-Image mehr). LittleFS enthält nur noch die Gerätekonfiguration.
- **Erst-Flash** (leere Geräte oder per Kabel / Web-Installer): `filaman_full_<Version>.bin` (ESP32) bzw. `filaman_full_esp32s3_<Version>.bin` (ESP32-S3) bei Offset 0.
- **Manuelles Update:** `upgrade_filaman_firmware_v<Version>.bin` (ESP32) bzw. `upgrade_filaman_firmware_esp32s3_v<Version>.bin` (ESP32-S3) auf der Seite `/upgrade` des Geräts hochladen.
- **Bestehende Geräte (älter als dieses Feature)** müssen einmal manuell mit `upgrade_filaman_firmware_*.bin` aktualisiert werden. Danach kommen Updates vom Server. Das alte separate Website-Image wird nicht mehr gebraucht und nicht mehr akzeptiert.

## Dokumentation

### Relevante Links
- [FilaMan Smart Scale v2: Bauseite](https://www.filaman.app/scale.de.html)
- [FilaMan-Scale-Model: 3D-Dateien und Bauanleitung](https://github.com/Fire-Devils/FilaMan-Scale-Model)
- [FilaMan-System](https://github.com/Fire-Devils/filaman-system)
- [PlatformIO Dokumentation](https://docs.platformio.org/)

### Tutorials und Beispiele
- [PlatformIO Erste Schritte](https://docs.platformio.org/en/latest/tutorials/espressif32/arduino_debugging_unit_testing.html)
- [ESP32 Web Server Tutorial](https://randomnerdtutorials.com/esp32-web-server-arduino-ide/)

## Lizenz

Dieses Projekt steht unter der MIT-Lizenz. Weitere Informationen finden Sie in der Datei [LICENSE](LICENSE.txt).

Für das Gehäusemodell der Waage v2 gilt eine andere Lizenz: [CC BY-NC-SA 4.0](https://github.com/Fire-Devils/FilaMan-Scale-Model/blob/main/LICENSE), nur nicht kommerzielle Nutzung.

## Materialien

### Nützliche Ressourcen
- [Offizielle ESP32-Dokumentation](https://docs.espressif.com/projects/esp-idf/en/latest/esp32/)
- [Arduino Bibliotheken](https://www.arduino.cc/en/Reference/Libraries)
- [NFC-Tag Informationen](https://learn.adafruit.com/adafruit-pn532-rfid-nfc/overview)

### Community und Support
- [PlatformIO Community](https://community.platformio.org/)
- [Arduino Forum](https://forum.arduino.cc/)
- [ESP32 Forum](https://www.esp32.com/)

## Verfügbarkeit

Der Code kann getestet und die Anwendung vom [GitHub-Repository](https://github.com/ManuelW77/Filaman-System-esp32) heruntergeladen werden.

### Wenn Sie meine Arbeit unterstützen möchten, freue ich mich über einen Kaffee
<a href="https://www.buymeacoffee.com/manuelw" target="_blank"><img src="https://cdn.buymeacoffee.com/buttons/v2/default-yellow.png" alt="Buy Me A Coffee" style="height: 30px !important;width: 108px !important;" ></a>
