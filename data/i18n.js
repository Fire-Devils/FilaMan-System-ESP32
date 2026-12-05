// FilaMan web UI translations (de/en). Included by every page.
// Language comes from /api/language, cached in localStorage to avoid flicker.
(function () {
    var DICT = {
        en: {
            'nav.start': 'Start', 'nav.scale': 'Scale', 'nav.setup': 'Setup', 'nav.upgrade': 'Upgrade',
            'status.sync': 'System Sync', 'status.kbFree': 'KB free',

            'title.index': 'FilaMan - Filament Management',
            'title.wifi': 'FilaMan - WiFi Info',
            'title.waage': 'FilaMan - Scale Configuration',
            'title.setup': 'FilaMan - Device Setup',
            'title.upgrade': 'FilaMan - Firmware Upgrade',

            'index.h1': 'Welcome to FilaMan',
            'index.sub': 'Your smart solution for <strong>Filament Management</strong> in 3D printing.',
            'index.compat.title': 'System Compatibility',
            'index.compat.text': 'Starting with <strong>Version 3.0.0</strong>, this scale is exclusively designed for use with the <a href="https://github.com/Fire-Devils/filaman-system" target="_blank" style="color: var(--accent-2); text-decoration: underline;">FilaMan-System</a>.',
            'index.about.title': 'About FilaMan',
            'index.about.text': 'FilaMan is designed to simplify filament spool management. Identify and weigh your spools automatically and keep your inventory synced with the FilaMan-System.',
            'index.about.btn': 'Visit Website',
            'index.f1.title': 'Spool Identification',
            'index.f1.text': 'Easily identify filament spools using NFC tags for instant tracking.',
            'index.f2.title': 'Automatic Sync',
            'index.f2.text': 'Seamlessly update spool data with the FilaMan API for accurate tracking.',
            'index.f3.title': 'Scale Integration',
            'index.f3.text': 'Built-in scale support for precise remaining weight calculation.',

            'wifi.h1': 'WiFi Configuration',
            'wifi.sub': 'Connection status and network management.',
            'wifi.connected': 'Connected',
            'wifi.p1': 'Your device is currently connected to WiFi and operating normally.',
            'wifi.p2': 'To change network settings or connect to a different access point, please use the hardware reset button (if available) or the WiFi manager portal.',
            'wifi.pill': 'Connected via Station Mode',

            'waage.h1': 'Scale Configuration',
            'waage.sub': 'Manage and calibrate your built-in scale for precise filament weighing.',
            'waage.actions': 'Scale Actions',
            'waage.calibrate': 'Calibrate Scale',
            'waage.tare': 'Tare Scale',
            'waage.autoTare': 'Enable Auto-TARE',
            'waage.connected': 'Scale connected via WebSocket',
            'waage.lost': 'Scale connection lost. Reconnecting...',
            'waage.ok': 'Action successful',
            'waage.err': 'Error while performing action',
            'calib.title': 'Calibration Procedure',
            'calib.intro': 'Follow these steps carefully to ensure accuracy:',
            'calib.s1': 'Ensure the scale is completely empty.',
            'calib.s2': 'Prepare a 500g calibration weight.',
            'calib.s3': 'Click "Start Calibration" below.',
            'calib.s4': 'Step 1: Wait for zero-point reading.',
            'calib.s5': 'Step 2: Place the 500g weight on the scale when prompted.',
            'calib.s6': 'Step 3: Remove the weight.',
            'calib.start': 'Start Calibration',

            'upgrade.h1': 'Firmware Upgrade',
            'upgrade.sub': 'Keep your device up to date with the latest features and security improvements.',
            'upgrade.warn.title': 'Important Warning',
            'upgrade.warn.text': 'Do <strong>not</strong> power off the device during the update process. A failed update may require manual recovery.',
            'upgrade.fw.title': 'Firmware Update',
            'upgrade.fw.text': 'Upload a new binary firmware file.',
            'upgrade.fw.btn': 'Start Update',
            'upgrade.progress': 'Update in progress...',
            'upgrade.failed': 'Update failed: ',

            'setup.h1': 'Device Setup',
            'setup.sub': 'Register your device to connect it with your FilaMan-System account.',
            'reg.title': 'System Registration',
            'reg.status': 'Current Status:',
            'reg.yes': 'Registered', 'reg.no': 'Not Registered',
            'reg.url': 'FilaMan API URL',
            'reg.url.ph': 'e.g. http://192.168.1.10:8000',
            'reg.code': 'Registration Code',
            'reg.code.ph': '6-digit code',
            'reg.code.hint': 'Enter the 6-digit code shown in your FilaMan Dashboard.',
            'reg.btn': 'Register Device',
            'reg.needBoth': 'Please provide both URL and Code',
            'reg.running': 'Registering device...',
            'reg.failed': 'Registration failed. Please check your code and URL.',
            'reg.net': 'Network error. Please check connection.',
            'reg.ok': 'Registration successful!',

            'gen.title': 'General Settings',
            'gen.lang': 'Language (display and web interface)',
            'disp.title': 'Display Settings',
            'disp.sleep': 'OLED Sleep Timeout',
            'disp.off': 'Disabled (always on)',
            'disp.30': '30 seconds', 'disp.60': '1 minute', 'disp.120': '2 minutes', 'disp.300': '5 minutes', 'disp.600': '10 minutes',
            'disp.hint': 'Display wakes automatically on weight change or NFC tag read.',
            'nfc.title': 'NFC Settings',
            'nfc.label': 'Read NFC only when the weight is stable',
            'nfc.hint': "Off by default. The NFC reader's radio field can disturb the scale (weight jitter of several grams). When enabled, the reader only polls in short windows while the weight is stable and is switched off otherwise. A tag can then take up to about 10 seconds to be detected. Applies immediately, no restart needed.",
            'touch.title': 'Touch Button',
            'touch.label': 'Spool full: long press sets the empty weight',
            'touch.hint': "Off by default. Hold the touch button for 1.5 s with a spool tag read and a stable weight, then tap again within 8 s to store the current weight as the spool's empty weight (tare) in FilaMan. A short press always tares the scale. Applies immediately, no restart needed.",
            'wifiset.title': 'WiFi Settings',
            'wifiset.power': 'WiFi Transmit Power',
            'wifiset.p195': '19.5 dBm (default, maximum range)',
            'wifiset.p170': '17 dBm', 'wifiset.p150': '15 dBm', 'wifiset.p130': '13 dBm', 'wifiset.p110': '11 dBm',
            'wifiset.p85': '8.5 dBm (lowest)',
            'wifiset.hint': 'Only lower this if your router keeps dropping the device, or if it sits right next to the access point. Applies immediately, no restart needed.',

            'bz.title': 'Buzzer',
            'bz.intro': 'Optional passive piezo disc for acoustic feedback.',
            'bz.enable': 'Enable buzzer',
            'bz.gpio': 'GPIO pin',
            'bz.gpio.desc': 'Pin the buzzer is connected to.',
            'bz.none': '- none -',
            'bz.wiring': 'Wiring: connect the piezo disc between the chosen GPIO and GND. No resistor needed.',
            'bz.ev.tag': 'Tag detected',
            'bz.ev.tag.desc': 'Short beep as soon as a spool with a tag is placed on the scale.',
            'bz.ev.weight': 'Weight sent',
            'bz.ev.weight.desc': 'Confirmation beep after the weight was sent to FilaMan.',
            'bz.ev.error': 'Error',
            'bz.ev.error.desc': 'Warning sound when something went wrong, e.g. a read or send error.',
            'bz.ev.write': 'Tag written',
            'bz.ev.write.desc': 'Confirmation sound after a tag was written successfully.',
            'bz.ev.writeError': 'Write error',
            'bz.ev.writeError.desc': 'Warning sound when writing a tag failed.',
            'bz.ev.writeNoTag': 'No tag found',
            'bz.ev.writeNoTag.desc': 'Sound when no tag was placed on the reader while writing.',
            'bz.on': 'On',
            'bz.off': 'Off',
            'bz.count': 'Beeps (1-5)',
            'bz.pitch': 'Pitch (Hz)',
            'bz.duration': 'Duration (ms)',
            'bz.pause': 'Pause (ms)',
            'bz.test': 'Preview',
            'bz.selectPin': 'Select a GPIO first.',
            'bz.testErr': 'Error playing test.',
            'bz.saveErrPin': 'Error saving setting (select a GPIO).',

            'common.save': 'Save',
            'common.saved': 'Saved.',
            'common.saveErr': 'Error saving setting.'
        },
        de: {
            'nav.start': 'Start', 'nav.scale': 'Waage', 'nav.setup': 'Einstellungen', 'nav.upgrade': 'Update',
            'status.sync': 'System-Sync', 'status.kbFree': 'KB frei',

            'title.index': 'FilaMan - Filamentverwaltung',
            'title.wifi': 'FilaMan - WLAN-Info',
            'title.waage': 'FilaMan - Waage einrichten',
            'title.setup': 'FilaMan - Geräte-Einstellungen',
            'title.upgrade': 'FilaMan - Firmware-Update',

            'index.h1': 'Willkommen bei FilaMan',
            'index.sub': 'Deine smarte Lösung für die <strong>Filamentverwaltung</strong> im 3D-Druck.',
            'index.compat.title': 'Systemkompatibilität',
            'index.compat.text': 'Ab <strong>Version 3.0.0</strong> arbeitet diese Waage ausschließlich mit dem <a href="https://github.com/Fire-Devils/filaman-system" target="_blank" style="color: var(--accent-2); text-decoration: underline;">FilaMan-System</a> zusammen.',
            'index.about.title': 'Über FilaMan',
            'index.about.text': 'FilaMan vereinfacht die Verwaltung deiner Filamentspulen. Spulen werden automatisch erkannt und gewogen, und dein Bestand bleibt mit dem FilaMan-System synchron.',
            'index.about.btn': 'Website besuchen',
            'index.f1.title': 'Spulenerkennung',
            'index.f1.text': 'Erkenne Filamentspulen einfach per NFC-Tag und behalte sie sofort im Blick.',
            'index.f2.title': 'Automatischer Abgleich',
            'index.f2.text': 'Spulendaten werden über die FilaMan-API nahtlos aktualisiert.',
            'index.f3.title': 'Integrierte Waage',
            'index.f3.text': 'Die eingebaute Waage berechnet das Restgewicht präzise.',

            'wifi.h1': 'WLAN-Konfiguration',
            'wifi.sub': 'Verbindungsstatus und Netzwerkverwaltung.',
            'wifi.connected': 'Verbunden',
            'wifi.p1': 'Das Gerät ist mit dem WLAN verbunden und arbeitet normal.',
            'wifi.p2': 'Um die Netzwerkeinstellungen zu ändern oder einen anderen Access Point zu nutzen, verwende die Hardware-Reset-Taste (falls vorhanden) oder das WLAN-Portal.',
            'wifi.pill': 'Verbunden im Station-Modus',

            'waage.h1': 'Waage einrichten',
            'waage.sub': 'Verwalte und kalibriere die eingebaute Waage für präzises Wiegen.',
            'waage.actions': 'Waagen-Aktionen',
            'waage.calibrate': 'Waage kalibrieren',
            'waage.tare': 'Waage tarieren',
            'waage.autoTare': 'Auto-Tara aktivieren',
            'waage.connected': 'Waage per WebSocket verbunden',
            'waage.lost': 'Verbindung zur Waage verloren. Verbinde neu...',
            'waage.ok': 'Aktion erfolgreich',
            'waage.err': 'Fehler bei der Aktion',
            'calib.title': 'Kalibrierung',
            'calib.intro': 'Gehe die Schritte sorgfältig durch, damit die Waage genau misst:',
            'calib.s1': 'Die Waage muss komplett leer sein.',
            'calib.s2': 'Halte ein 500-g-Kalibriergewicht bereit.',
            'calib.s3': 'Klicke unten auf „Kalibrierung starten“.',
            'calib.s4': 'Schritt 1: Warte, bis der Nullpunkt gemessen ist.',
            'calib.s5': 'Schritt 2: Lege das 500-g-Gewicht auf, sobald du dazu aufgefordert wirst.',
            'calib.s6': 'Schritt 3: Nimm das Gewicht wieder ab.',
            'calib.start': 'Kalibrierung starten',

            'upgrade.h1': 'Firmware-Update',
            'upgrade.sub': 'Halte das Gerät mit den neuesten Funktionen und Sicherheitsverbesserungen auf dem aktuellen Stand.',
            'upgrade.warn.title': 'Wichtiger Hinweis',
            'upgrade.warn.text': 'Schalte das Gerät während des Updates <strong>nicht</strong> aus. Ein fehlgeschlagenes Update kann eine manuelle Wiederherstellung nötig machen.',
            'upgrade.fw.title': 'Firmware aktualisieren',
            'upgrade.fw.text': 'Lade eine neue Firmware-Datei (.bin) hoch.',
            'upgrade.fw.btn': 'Update starten',
            'upgrade.progress': 'Update läuft...',
            'upgrade.failed': 'Update fehlgeschlagen: ',

            'setup.h1': 'Geräte-Einstellungen',
            'setup.sub': 'Registriere das Gerät, um es mit deinem FilaMan-System-Konto zu verbinden.',
            'reg.title': 'System-Registrierung',
            'reg.status': 'Aktueller Status:',
            'reg.yes': 'Registriert', 'reg.no': 'Nicht registriert',
            'reg.url': 'FilaMan-API-URL',
            'reg.url.ph': 'z. B. http://192.168.1.10:8000',
            'reg.code': 'Registrierungscode',
            'reg.code.ph': '6-stelliger Code',
            'reg.code.hint': 'Gib den 6-stelligen Code aus deinem FilaMan-Dashboard ein.',
            'reg.btn': 'Gerät registrieren',
            'reg.needBoth': 'Bitte URL und Code angeben',
            'reg.running': 'Gerät wird registriert...',
            'reg.failed': 'Registrierung fehlgeschlagen. Bitte Code und URL prüfen.',
            'reg.net': 'Netzwerkfehler. Bitte Verbindung prüfen.',
            'reg.ok': 'Registrierung erfolgreich!',

            'gen.title': 'Allgemeine Einstellungen',
            'gen.lang': 'Sprache (Display und Weboberfläche)',
            'disp.title': 'Display-Einstellungen',
            'disp.sleep': 'OLED-Ruhemodus nach',
            'disp.off': 'Deaktiviert (immer an)',
            'disp.30': '30 Sekunden', 'disp.60': '1 Minute', 'disp.120': '2 Minuten', 'disp.300': '5 Minuten', 'disp.600': '10 Minuten',
            'disp.hint': 'Das Display wacht bei Gewichtsänderung oder NFC-Tag automatisch auf.',
            'nfc.title': 'NFC-Einstellungen',
            'nfc.label': 'NFC nur lesen, wenn das Gewicht stabil ist',
            'nfc.hint': 'Standardmäßig aus. Das Funkfeld des NFC-Lesers kann die Waage stören (Gewichtsschwankungen von mehreren Gramm). Ist die Option aktiv, sucht der Leser nur in kurzen Zeitfenstern bei stabilem Gewicht und ist sonst abgeschaltet. Ein Tag kann dann bis zu etwa 10 Sekunden brauchen, bis er erkannt wird. Gilt sofort, ohne Neustart.',
            'touch.title': 'Touch-Taste',
            'touch.label': 'Spule voll: langer Druck setzt das Leergewicht',
            'touch.hint': 'Standardmäßig aus. Halte die Touch-Taste 1,5 s gedrückt, während ein Spulen-Tag gelesen ist und das Gewicht stabil ist, und tippe dann innerhalb von 8 s erneut, um das aktuelle Gewicht als Leergewicht (Tara) der Spule in FilaMan zu speichern. Ein kurzer Druck tariert die Waage immer. Gilt sofort, ohne Neustart.',
            'wifiset.title': 'WLAN-Einstellungen',
            'wifiset.power': 'WLAN-Sendeleistung',
            'wifiset.p195': '19,5 dBm (Standard, maximale Reichweite)',
            'wifiset.p170': '17 dBm', 'wifiset.p150': '15 dBm', 'wifiset.p130': '13 dBm', 'wifiset.p110': '11 dBm',
            'wifiset.p85': '8,5 dBm (minimal)',
            'wifiset.hint': 'Verringere den Wert nur, wenn der Router das Gerät immer wieder trennt oder das Gerät direkt neben dem Access Point steht. Gilt sofort, ohne Neustart.',

            'bz.title': 'Summer',
            'bz.intro': 'Optionaler passiver Piezo-Summer für akustische Rückmeldung.',
            'bz.enable': 'Summer aktiv',
            'bz.gpio': 'GPIO-Pin',
            'bz.gpio.desc': 'Pin, an dem der Summer angeschlossen ist.',
            'bz.none': '- keiner -',
            'bz.wiring': 'Verkabelung: Piezo-Plättchen zwischen den gewählten GPIO und GND anschließen. Kein Widerstand nötig.',
            'bz.ev.tag': 'Tag erkannt',
            'bz.ev.tag.desc': 'Kurzer Ton, sobald eine Spule mit Tag aufgelegt wird.',
            'bz.ev.weight': 'Gewicht gesendet',
            'bz.ev.weight.desc': 'Bestätigungston, nachdem das Gewicht an FilaMan gesendet wurde.',
            'bz.ev.error': 'Fehler',
            'bz.ev.error.desc': 'Warnton, wenn etwas schiefgelaufen ist, z. B. ein Lese- oder Sendefehler.',
            'bz.ev.write': 'Tag geschrieben',
            'bz.ev.write.desc': 'Bestätigungston, nachdem ein Tag erfolgreich beschrieben wurde.',
            'bz.ev.writeError': 'Fehler beim Schreiben',
            'bz.ev.writeError.desc': 'Warnton, wenn das Beschreiben eines Tags fehlgeschlagen ist.',
            'bz.ev.writeNoTag': 'Kein Tag gefunden',
            'bz.ev.writeNoTag.desc': 'Ton, wenn beim Beschreiben kein Tag aufgelegt wurde.',
            'bz.on': 'An',
            'bz.off': 'Aus',
            'bz.count': 'Anzahl (1-5)',
            'bz.pitch': 'Tonhöhe (Hz)',
            'bz.duration': 'Dauer (ms)',
            'bz.pause': 'Pause (ms)',
            'bz.test': 'Hörprobe',
            'bz.selectPin': 'Bitte zuerst einen GPIO wählen.',
            'bz.testErr': 'Fehler bei der Hörprobe.',
            'bz.saveErrPin': 'Fehler beim Speichern (GPIO wählen).',

            'common.save': 'Speichern',
            'common.saved': 'Gespeichert.',
            'common.saveErr': 'Fehler beim Speichern.'
        }
    };

    var lang = 'en';
    try {
        var cached = localStorage.getItem('fm_lang');
        if (cached === 'de' || cached === 'en') lang = cached;
    } catch (e) { /* localStorage unavailable */ }

    function t(key) {
        var d = DICT[lang];
        if (d && d[key] !== undefined) return d[key];
        if (DICT.en[key] !== undefined) return DICT.en[key];
        return key;
    }

    function applyI18n(root) {
        root = root || document;
        document.documentElement.lang = lang;
        root.querySelectorAll('[data-i18n]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i18n')); });
        root.querySelectorAll('[data-i18n-html]').forEach(function (el) { el.innerHTML = t(el.getAttribute('data-i18n-html')); });
        root.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) { el.placeholder = t(el.getAttribute('data-i18n-placeholder')); });
        root.querySelectorAll('[data-i18n-title]').forEach(function (el) { el.title = t(el.getAttribute('data-i18n-title')); });
        root.querySelectorAll('[data-i18n-value]').forEach(function (el) { el.value = t(el.getAttribute('data-i18n-value')); });
    }

    // Set the language (e.g. after the user changed it), cache it and re-translate.
    function setLang(l) {
        if (l !== 'de' && l !== 'en') return;
        var changed = l !== lang;
        lang = l;
        try { localStorage.setItem('fm_lang', l); } catch (e) { /* ignore */ }
        applyI18n();
        if (changed) document.dispatchEvent(new CustomEvent('fm-lang-change', { detail: l }));
    }

    function getLang() { return lang; }

    window.t = t;
    window.applyI18n = applyI18n;
    window.setLang = setLang;
    window.getLang = getLang;

    // 1) apply cached language immediately, 2) reconcile with the device setting
    function init() {
        applyI18n();
        fetch('/api/language')
            .then(function (r) { return r.json(); })
            .then(function (d) { if (d && d.lang) setLang(d.lang); })
            .catch(function () { /* keep cached language */ });
    }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
