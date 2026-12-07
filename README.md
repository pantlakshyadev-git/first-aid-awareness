# First Aid Awareness App 🚑

An offline-first, cross-platform **First-Aid Awareness & Guidance Application** built with **Kotlin Multiplatform (KMP)** and **Jetpack Compose Multiplatform**. 

Developed for the **Innovation & Design Thinking Lab (AID151/AID251)**.

---

## 🌟 Vision & Core Philosophy

$$\text{LEARN} \longrightarrow \text{ASSIST} \longrightarrow \text{ESCALATE}$$

The application provides quick, structured, step-by-step guidance during emergency situations, helps users learn first-aid procedures beforehand, and facilitates immediate emergency escalation.

---

## 🚀 Key Features

- 🚑 **Guided Emergency Triage**: Interactive decision-tree pathways for Choking, Severe Bleeding, Burns, Heart Attack, Cardiac Arrest, and more.
- 📚 **Learning Library with Visual Summaries**: Five educational lessons with visual recaps, based on the references listed in the app.
- 🎒 **First-Aid Kit Explorer**: Visual showcase of essential first-aid supplies with high-resolution item images and usage tips.
- 🧠 **Interactive Knowledge Quiz**: Customizable quizzes (5, 10, or 20 questions) from a 24-question bank across six categories with instant answer feedback and score reporting.
- 🌐 **Multi-Language Support (English & Hindi)**: Full bilingual UI and medical content switching on the fly.
- 🌓 **Dynamic Light & Dark Themes**: Customizable visual themes (Light, Dark, and System default).
- 🚨 **Emergency Escalation**: One-tap emergency call shortcut (`112` for India) on supported mobile devices.
- 🔍 **Full-Text Search**: Instant search across all first-aid lessons and emergency guidance protocols.
- 📶 **100% Offline-First**: All data, lessons, icons, and images are bundled locally. No internet connection required.

---

## 🏗️ Technology Stack & Architecture

- **Language & Core Framework**: Kotlin 2.2.20, Kotlin Multiplatform (KMP)
- **UI Framework**: Jetpack Compose Multiplatform (Compose for Desktop & Android)
- **Architecture Pattern**: Unidirectional Data Flow (State & Event model)
- **Serialization**: `kotlinx.serialization` (JSON parsing)
- **Build System**: Gradle 8.14.3 / Android Gradle Plugin 8.11.1 / Java 21
- **CI/CD**: GitHub Actions (automated tests and Android/desktop installer packaging; iOS Simulator CI is deferred until the final roadmap stage)
- **Legacy Prototype**: Python 3.12 / Tkinter desktop reference app (`python_reference/`)

---

## 📂 Project Structure

```text
first-aid-awareness/
├── composeApp/                     # Main Compose Multiplatform Application Module
│   ├── src/
│   │   ├── commonMain/             # Shared UI & Business Logic (Kotlin Multiplatform)
│   │   │   ├── composeResources/   # Bundled assets (JSON data, images, icons)
│   │   │   └── kotlin/com/ben/firstaid/
│   │   │       ├── App.kt          # Main Navigation & App Composables
│   │   │       ├── AppState.kt     # Global State Management
│   │   │       ├── Model.kt        # Data Models
│   │   │       ├── Logic.kt        # Triage & Quiz Logic
│   │   │       ├── Translation.kt  # Multi-language Engine (EN / HI)
│   │   │       ├── Theme.kt        # Material 3 Color Schemes & Themes
│   │   │       └── ...             # Screen composables & utilities
│   │   ├── androidMain/            # Android Specific Entry Point & Platform Code
│   │   ├── desktopMain/            # Desktop JVM Specific Launcher & Platform Code
│   │   ├── iosMain/                # iOS ViewController Entry Point
│   │   ├── commonTest/             # Unit tests for shared logic
│   │   └── desktopTest/            # Unit tests for bundled data & JSON structures
├── python_reference/               # Legacy Python/Tkinter Desktop Reference Version
├── docs/                           # Architecture, Design Journal, Viva Code Maps
└── .github/workflows/              # GitHub Actions CI/CD Workflows
```

---

## 🛠️ Prerequisites & Setup

1. **Java Development Kit (JDK)**: JDK 21 is required.
   - Configure in Android Studio: *Settings → Build, Execution, Deployment → Build Tools → Gradle → Gradle JDK* $\rightarrow$ Select JDK 21.
2. **Android Studio**: Android Studio Ladybug (or newer) with **Android SDK Platform 35** installed.
3. **WiX Toolset v3.11+** *(Windows only, required for `.msi` package build)*:
   ```powershell
   winget install --id WiXToolset.WiXToolset
   ```

---

## ⚡ Execution & Packaging Guide

### 1. Running the App

| Target Platform | Command (from project root) |
| :--- | :--- |
| **Windows Desktop App** | `.\gradlew.bat :composeApp:run` |
| **Linux / macOS Desktop App** | `./gradlew :composeApp:run` |
| **Android App** | Select `composeApp` run configuration in Android Studio $\rightarrow$ Press **Run ▶** |
| **Python Reference App** | `cd python_reference && python main.py` |

---

### 2. Building Installers & Packages

| Target Package | Output Format | Command | Output Directory |
| :--- | :--- | :--- | :--- |
| **Windows Installer** | `.msi` | `.\gradlew.bat :composeApp:packageMsi` | `composeApp/build/compose/binaries/main/msi/` |
| **Linux Package** | `.deb` | `./gradlew :composeApp:packageDeb` | `composeApp/build/compose/binaries/main/deb/` |
| **macOS Installer** | `.dmg` | `./gradlew :composeApp:packageDmg` | `composeApp/build/compose/binaries/main/dmg/` |
| **Android Debug APK** | `.apk` | `.\gradlew.bat :composeApp:assembleDebug` | `composeApp/build/outputs/apk/debug/` |
| **iOS Simulator app** | `.app` (unsigned) | Build with the Xcode project generated from `iosApp/project.yml` | `build/ios-simulator/Build/Products/Debug-iphonesimulator/` |

---

### 3. Running Unit Tests

```bash
# Run Kotlin Multiplatform unit tests
.\gradlew.bat :composeApp:desktopTest

# Run Python reference unit tests
cd python_reference && python -m unittest discover -s tests -p "test_*.py"
```

*HTML Test Reports:* `composeApp/build/reports/tests/desktopTest/index.html`

---

## 🧪 Quality Assurance & CI/CD

The project features automated CI workflow checks via **GitHub Actions** (`.github/workflows/platform-builds.yml`) that automatically trigger on push/pull requests:
- ✅ **Unit Tests**: Runs Kotlin desktop JVM tests and Python reference unit tests.
- 📦 **Cross-Platform Packaging**: Builds `.msi` (Windows), `.deb` (Linux), `.dmg` (macOS), and `.apk` (Android). The iOS Simulator job is intentionally deferred while the remaining roadmap work is completed. A device-installable IPA will require Apple signing and a separate archive/export setup.

---

## 🌐 Download Website

A responsive download portal for the Android APK, Windows MSI, Linux DEB, and macOS DMG is maintained in [`download-site/`](download-site/). It reads the latest published GitHub Release and displays individual installer links, release details, file sizes, and SHA-256 checksums. Deployment instructions are in [Download Website Deployment](docs/download-website-deployment.md). The portal becomes public after GitHub Pages is enabled and the website changes are merged to `main`.

---

## 📖 Documentation & Viva Resources

Detailed design rationale, architectural diagrams, and viva preparation guides are stored in the [`docs/`](docs/) directory:
- [Architecture Overview](docs/architecture.md)
- [Kotlin Code Map & Viva Guide](docs/kotlin_code_map_and_viva.md)
- [Design Journal](docs/design_journal_template.md)
- [Hindi Translation Notes](docs/hindi_translation_notes.md)
- [Image Credits & Licensing](docs/image_credits.md)

---

## ⚠️ Medical Disclaimer

> **IMPORTANT**: This application is strictly for **first-aid awareness, education, and instructional reference**. It is **not** a medical diagnostic tool and does **not** replace certified first-aid training, professional medical advice, or emergency medical services. In any real life-threatening emergency, immediately contact your local emergency services (In India, call **112**).

---

## 📄 License & Credits

Created as part of the **Innovation & Design Thinking Lab**. Medical-awareness content is summarized from the references listed in the app, including the **American Red Cross**, **British Red Cross**, **NHS**, **Government of India ERSS 112**, and **Mayo Clinic**.
