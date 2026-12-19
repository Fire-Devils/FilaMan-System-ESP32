## Modifications – alternative housing by RainerBavaria

Alternative enclosure for the FilaMan scale, designed in Autodesk Fusion.
**Only the housing changes** – electronics, wiring and firmware are 100 % original (ESP32, HX711 + 5 kg load cell, 0.96" OLED, PN532, touch sensor), so the original build guide and firmware work unchanged.

<img src="./Images/Showcase_usermod_RainerBavaria.jpg" width="400"> <img src="./Images/Front_Display_usermod_RainerBavaria.jpg" width="400">

---

### What's different?

- **Smaller footprint** – takes up less space on the desk or shelf than the original housing.
- **Better readable display** – the 0.96" OLED sits in a front window and is easier to read.
- **NFC reader in its own upright holder** at the back – the spool stands right in front of it.
- **Curved spool cradle** on top – the spool sits centered and does not roll off.

### Printed parts

| File | Part | Note |
|---|---|---|
| `Housing_usermod_RainerBavaria.stl` | Housing incl. NFC holder | |
| `ScaleTop_usermod_RainerBavaria.stl` | Curved spool cradle | print tilted (see below) |
| `Spacer_usermod_RainerBavaria.stl` | Spacer block between load cell and cradle | |
| `USB-Plug_usermod_RainerBavaria.stl` | Plug for the USB cable hole | optional |

### Hardware

Same electronics as the original FilaMan BOM. Additional hardware:
- **4× M4 screws**
  - 2× M4 × 25–30 mm – from the top through spool cradle and spacer block into the load cell
  - 2× M4 × 15–20 mm – from below through the housing floor into the load cell
- **M3 screws + M3 heat-set inserts** – HX711 board and ESP32 (4 pcs minimum, 6 pcs recommended)
- **Hot glue** – to fix the touch sensor from the inside

### Limitations

- The full **5 kg capacity is only available with a centered load** (spool placed in the middle of the cradle).
- With an extremely off-center load, the cradle can touch the housing on one side from about **2 kg** – the reading is then wrong. Always place the spool in the middle.

### Printing

- Material: PLA (printed and tested). Other materials like PETG or ASA should work just as well.
- No special settings needed – standard profile is fine.
- **Exception: the spool cradle (ScaleTop) is printed tilted.**

### Assembly

1. Melt the M3 heat-set inserts into the housing.
2. Mount the HX711 board and the ESP32 with M3 screws.
3. Press the display and the NFC reader into their openings – both are a tight fit (hot glue optional for extra safety).
4. Fix the touch sensor from the inside behind the finger icon with hot glue.
5. Screw the load cell to the housing floor from below with 2× M4 × 15–20 mm. Put the spacer block on top and screw on the spool cradle from the top with 2× M4 × 25–30 mm.
6. Optionally close the USB cable hole with the plug.
7. Wire and flash everything according to the [original FilaMan documentation](https://github.com/ManuelW77/Filaman).

### Inside

> **Note:** These photos show the first prototype with an earlier ESP32 mount, which was fixed with hot glue. The ESP32 mount has been changed in the final version – the ESP32 is now screwed in (M3 + heat-set inserts), **no hot glue needed**.
>
> **Hinweis:** Die Innenfotos zeigen noch den ersten Prototyp mit falscher ESP32-Halterung und Heißkleber. Die Halterung wurde in der finalen Version geändert – das ESP32 wird verschraubt, **Heißkleber ist dafür nicht mehr nötig**.

<img src="./Images/Open_Housing_usermod_RainerBavaria.jpg" width="300"> <img src="./Images/Inside_usermod_RainerBavaria.jpg" width="300"> <img src="./Images/Inside_Top_usermod_RainerBavaria.jpg" width="400">

### Files

- `CAD/` – complete assembly as STEP and as Fusion archive (`.f3z`) for further editing
- `STL/` – printable parts
- `Images/` – photos

---

## Deutsch (kurz)

Alternatives Gehäuse für die FilaMan-Waage, konstruiert in Fusion. Nur das Gehäuse ist neu – Elektronik und Firmware bleiben original.

- **Weniger Platzbedarf** als das Original-Gehäuse, **Display besser lesbar**
- NFC-Leser in eigenem, senkrechtem Halter hinten; gewölbte Spulenauflage oben
- Teile: Gehäuse, Waagschale, Distanzklotz, Stöpsel für das USB-Kabel-Loch (optional)
- Gedruckt in PLA (andere Materialien wie PETG oder ASA sollten genauso funktionieren), keine besonderen Einstellungen – nur die Waagschale wird schräg gedruckt
- Schrauben: 4× M4 – 2× 25–30 mm von oben durch Waagschale und Distanzklotz in die Wägezelle, 2× 15–20 mm von unten durch den Gehäuseboden in die Wägezelle, M3 mit Einschmelzmuttern für HX711-Board und ESP32 (mind. 4, besser 6 Stück)
- Display und NFC-Leser sitzen in strenger Passung (Heißkleber optional), Touch-Sensor wird von innen mit Heißkleber fixiert

**Wichtig:** Die vollen 5 kg gehen nur bei mittiger Beladung. Bei extrem einseitiger Last stößt die Waagschale ab etwa 2 kg einseitig ans Gehäuse – dann stimmt der Messwert nicht. Spule immer mittig aufsetzen.

## Changelog

### Version 1.0 – 2026-12-19
- Initial release.
