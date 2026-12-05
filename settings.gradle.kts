pluginManagement {
    repositories {
        google()
        mavenCentral()
        gradlePluginPortal()
    }
}
// CI and local development use an explicitly installed JDK (Java 21).
// No Gradle Java toolchain auto-provisioning is configured in this project,
// so the Foojay resolver plugin is unnecessary here.
dependencyResolutionManagement {
    repositoriesMode.set(RepositoriesMode.FAIL_ON_PROJECT_REPOS)
    repositories { google(); mavenCentral() }
}
rootProject.name = "FirstAidAwareness"
include(":composeApp")
