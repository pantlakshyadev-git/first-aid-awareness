# Changelog

## Phase 1 — bug-fix release (Kotlin 1.0.0)
Logic: guidance can no longer be stale or built from missing answers; quiz answers lock; sources shown.
Android: Back button, rotation, edge-to-edge insets, Material navigation bar, tap-to-call.
UI: kit pictures, clickable source links, persistent Emergency button, dark-mode-safe surface, letter badges.
Build: typed JSON model, `.gitignore`, Gradle properties, lowercase Linux package name, JVM 11 target,
iosX64 removed, Kotlin tests, CI runs tests, Windows upgrade UUID.
Data: quiz distractors rewritten so the correct answer is not usually the longest; Python version string 0.4.1.
Docs: README, architecture, verification checklist, Kotlin viva guide.
Removed: empty `python_tools/` folder, `.idea/` folder.

## Roadmap Phase 4 — content, diagrams and quizzes
Learning: added a visual summary to every lesson; the heart-awareness lesson uses a side-by-side concept comparison, while other lessons use a numbered sequence based on their existing translated sections.
Quiz: expanded the bank from 20 to 24 questions, added coverage for emergency awareness, kit maintenance, burns and choking, and translated the new questions into Hindi.
Validation: Kotlin and Python checks now catch duplicate IDs/options, incomplete lessons and pathways, invalid references, blank quiz content and missing explanations. Quiz edge cases (negative counts, empty sessions and invalid selections) are guarded in both implementations.
Safety wording: heart-attack medication decisions are deferred to emergency operators or qualified professionals; choking guidance flags situations that may require a different technique.
Quiz logic: negative question counts safely produce an empty quiz; sessions reject empty question sets and ignore answers not present in the current question.
CI: iOS Simulator job is retained but deferred; release packaging currently depends on desktop and Android only.
