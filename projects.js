// Edit these projects to personalize your portfolio. Each media item refers to a local file.
window.PORTFOLIO_PROJECTS = [
  {
    "title": "Solar Regatta",
    "category": "Team",
    "summary": "Wireless telemetry for Sierra College’s first-place solar race boat.",
    "skills": "ESP32 · ESP-NOW · Power systems",
    "paragraphs": [
      "How long could our batteries run the motor under load? I worked with my teammates to estimate runtime from current draw and battery capacity. I built a telemetry board to send live readings back to shore.",
      "After several board revisions, I started testing each module separately. That made it easier to isolate problems before race day. At the 2026 SMUD Solar Regatta, we completed 20 endurance laps. The runner-up finished 12."
    ],
    "media": [
      {
        "src": "photos/telemetry-components.jpeg",
        "label": "Component side",
        "alt": "ESP32-based perfboard prototype with ADC and power modules",
        "fit": "telemetryPhoto"
      },
      {
        "src": "photos/telemetry-solder-side.jpeg",
        "label": "Solder side",
        "alt": "Hand-wired connections on the underside of the perfboard"
      }
    ]
  },
  {
    "title": "FPV Quadcopter",
    "category": "Personal",
    "summary": "A compact 3.5-inch drone built for first-person flight.",
    "skills": "F405 Mini · ELRS · Analog video",
    "paragraphs": [
      "I paired a SpeedyBee F405 Mini flight controller with a 35 A speed controller and a 3S battery. My design target was a flying weight under 250 grams.",
      "The drone has two radio links. The ELRS receiver takes stick commands from my RadioMaster Pocket, while the TX800 sends the camera view to my goggles."
    ],
    "media": [
      {
        "src": "photos/fpv-quadcopter.jpeg",
        "label": "Assembled drone",
        "alt": "Top-down view of the assembled FPV quadcopter",
        "fit": "dronePhoto"
      },
      {
        "src": "photos/fpv-internals.jpeg",
        "label": "Flight electronics",
        "alt": "Exposed flight controller, camera, wiring and motor connections"
      }
    ]
  },
  {
    "title": "PicoPlayer",
    "category": "Personal",
    "summary": "A pocket MP3 player with physical controls and a custom enclosure.",
    "skills": "Raspberry Pi Pico · UART · CAD",
    "paragraphs": [
      "I wanted a music player I could operate by feel. A Raspberry Pi Pico reads the buttons and sends playback commands over UART to a DFPlayer Mini, which plays tracks from an SD card.",
      "I used a 240 × 280 display for the interface and designed the enclosure around the screen, buttons, and rechargeable battery. The player remembers the last volume setting."
    ],
    "media": [
      {
        "src": "photos/picoplayer.jpeg",
        "label": "Playback interface",
        "alt": "PicoPlayer prototype with LCD, buttons and SD card module",
        "fit": "playerPhoto"
      },
      {
        "src": "photos/picoplayer-internals.jpeg",
        "label": "Power and controls",
        "alt": "Internal perfboards with Raspberry Pi Pico, rechargeable battery, charger, boost converter and wiring"
      }
    ]
  },
  {
    "title": "Digital ID",
    "category": "Personal",
    "summary": "A dual-display digital badge with a custom 3D-printed enclosure.",
    "skills": "E-paper · OLED · Bluetooth · CAD",
    "paragraphs": [
      "I built a digital badge using a 200 × 200 e-paper display alongside a small OLED. The e-paper holds a static image, while the OLED can show moving graphics. I designed and iterated the enclosure to fit the electronics.",
      "The goal is to update the badge wirelessly from a phone and use it to share my work when networking. Explore the physical build, the exposed electronics and a short display demo.",
      "The interactive model uses my three CAD meshes. Colors and screen graphics are illustrative, and board placement is approximate."
    ],
    "media": [
      {
        "src": "photos/digital-id-enclosure.jpeg",
        "label": "Enclosure and iterations",
        "alt": "Assembled digital badge surrounded by 3D-printed enclosure iterations",
        "fit": "badgePhoto"
      },
      {
        "src": "photos/digital-id-board.jpeg",
        "label": "Exposed electronics",
        "alt": "E-paper eye image and animated OLED on a hand-wired perfboard"
      },
      {
        "src": "photos/digital-id-demo.mp4",
        "label": "Display demo · 8 sec",
        "alt": "Eight-second demonstration of the working badge",
        "type": "video",
        "poster": "photos/digital-id-demo.jpg"
      }
    ],
    "interactiveBadge": true
  },
  {
    "title": "Smart Cane Electronics",
    "category": "Team",
    "summary": "Bench prototype of audio and haptic feedback electronics for a mobility aid.",
    "skills": "Raspberry Pi · Haptics · Audio",
    "paragraphs": [
      "As electrical lead on a smart cane internship project, I worked on the wiring, parts list and code for an electronics prototype intended to support on-device object detection. The photo shows the internal system on the bench; we did not build a completed physical cane.",
      "I worked on connecting detection to two types of feedback: spoken descriptions through a speaker and tactile cues through a vibration motor. I also worked on the mobile app prototype."
    ],
    "media": [
      {
        "src": "photos/smart-cane-electronics.jpeg",
        "label": "Bench electronics prototype",
        "alt": "Raspberry Pi development board wired to a vibration motor, battery, power module and speaker",
        "fit": "canePhoto"
      }
    ]
  },
  {
    "title": "Bench Power Supply",
    "category": "Personal",
    "summary": "A desktop ATX supply repurposed for electronics experiments.",
    "skills": "ATX · DC conversion",
    "paragraphs": [
      "I converted a 430 W computer power supply into a bench supply for testing electronics.",
      "The design combines fixed ATX outputs, adjustable buck and boost converters, and USB power. That gives me several ways to power a prototype as I test its components."
    ],
    "media": [
      {
        "src": "photos/bench-power-supply.jpeg",
        "label": "Bench supply",
        "alt": "ATX bench supply with adjustable converter display, USB ports and binding posts",
        "fit": "benchPhoto"
      }
    ]
  },
  {
    "title": "Handheld Console Mods",
    "category": "Personal",
    "summary": "Game Boy and other handheld console repairs and hardware modifications.",
    "skills": "Console repair · Hardware modding",
    "paragraphs": [
      "I started repairing and modifying retro game consoles in 2020. These projects include a Game Boy Advance SP converted from its original clamshell shape into a compact vertical handheld, a customized Game Boy Color and other handheld hardware modifications.",
      "Working on retro consoles introduced me to hands-on electronics, disassembly, soldering, and troubleshooting. It helped spark my interest in electrical engineering."
    ],
    "media": [
      {
        "src": "photos/gameboy-overhead.webp",
        "label": "Overhead view",
        "alt": "Modified Game Boy Advance SP with metallic housing and yellow buttons",
        "fit": "gameboyPhoto"
      },
      {
        "src": "photos/gameboy-standing.webp",
        "label": "Standing view",
        "alt": "Modified Game Boy Advance SP displaying its startup screen beside cartridges"
      },
      {
        "src": "photos/gameboy-color.jpeg",
        "label": "Customized Game Boy Color",
        "alt": "Turquoise Game Boy Color displaying a green face"
      },
      {
        "src": "photos/gameboy-clear.jpeg",
        "label": "Transparent Game Boy",
        "alt": "Transparent handheld console displaying Wario Land"
      },
      {
        "src": "photos/switch-shell.jpeg",
        "label": "Transparent Switch shell",
        "alt": "Handheld Nintendo Switch with a translucent purple back shell"
      }
    ]
  }
];
