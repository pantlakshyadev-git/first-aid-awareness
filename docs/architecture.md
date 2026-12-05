# Architecture overview

All shared code is in `composeApp/src/commonMain/kotlin/com/ben/firstaid/`.

| File | Job |
|---|---|
| `Model.kt` | Typed data classes that match `first_aid_data.json`, plus constants (112, version). |
| `Logic.kt` | Pure logic with no UI: rule engine, data validator, search, quiz maker, `QuizSession`. Unit-tested. |
| `AppState.kt` | Screens, navigation back stack, answers, search text, quiz. Survives screen changes and rotation. |
| `App.kt` | Loads and validates the JSON, then draws the top bar, side/bottom navigation and the current screen. |
| `Screens.kt` | Home, Guided First Aid, Guidance, Learn, Kit, More, Quiz, Search, Emergency, Sources, About, Settings, and detail screens. |
| `QuizScreen.kt` | Quiz setup, one question at a time, feedback, and result. |
| `Ui.kt` | Shared building blocks: cards, radio rows, tap-to-call button, kit image, and reusable layout elements. |
| `LearningDiagrams.kt` | Accessible visual lesson recaps generated from the same translated lesson sections. |
| `Translation.kt` / `UiStrings.kt` | English/Hindi content overlay and fixed interface strings. |
| `Theme.kt` | Light and dark Material 3 color schemes. |
| `Platform.kt` | `expect` declarations: can the device place calls, and the Android Back handler. |

Platform folders: `androidMain` (MainActivity, manifest, Back handler), `desktopMain` (window, main),
`iosMain` (view controller). Tests: `commonTest` (logic, with small hand-made data) and `desktopTest`
(the real bundled JSON and kit images).

Bundled content: six guided situations, five lessons, ten kit items, 24 quiz questions across six categories, and ten references. `composeResources/files/first_aid_data.json` (must stay identical to
`python_reference/data/first_aid_data.json`) and `composeResources/drawable/kit/<item id>.png`.

Safety design: every situation's `default_pathway` is the escalating one, the guidance screen is computed from
the current answers every time it is drawn, and guidance is never shown until every question is answered.
Emergency help is one tap away on every screen.
