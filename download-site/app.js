(() => {
  "use strict";

  const OWNER = "pantlakshyadev-git";
  const REPO = "first-aid-awareness";
  const RELEASE_API = `https://api.github.com/repos/${OWNER}/${REPO}/releases/latest`;
  const platforms = [
    { ext: ".apk", id: "apk", name: "Android APK" },
    { ext: ".msi", id: "msi", name: "Windows MSI" },
    { ext: ".deb", id: "deb", name: "Linux DEB" },
    { ext: ".dmg", id: "dmg", name: "macOS DMG" }
  ];

  const formatBytes = (bytes) => {
    if (!Number.isFinite(bytes) || bytes <= 0) return "Size unavailable";
    const units = ["B", "KB", "MB", "GB"];
    const index = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
    return `${(bytes / Math.pow(1024, index)).toFixed(index === 0 ? 0 : 1)} ${units[index]}`;
  };

  const setText = (id, value) => {
    const element = document.getElementById(id);
    if (element) element.textContent = value;
  };

  const enableDownload = (platform, asset) => {
    const link = document.getElementById(`download-${platform.id}`);
    const size = document.getElementById(`size-${platform.id}`);
    if (!link || !asset || !asset.browser_download_url) return;
    const url = new URL(asset.browser_download_url);
    if (url.protocol !== "https:" || url.hostname !== "github.com") return;
    link.href = url.href;
    link.removeAttribute("aria-disabled");
    link.classList.remove("is-disabled");
    link.setAttribute("download", "");
    if (size) size.textContent = formatBytes(asset.size);
  };

  const setLanguage = (language) => {
    document.documentElement.lang = language === "hi" ? "hi" : "en";
    document.documentElement.dir = "ltr";
    document.querySelectorAll("[data-en][data-hi]").forEach((element) => {
      const value = element.getAttribute(language === "hi" ? "data-hi" : "data-en");
      if (value !== null) element.innerHTML = value;
    });
    const button = document.getElementById("languageToggle");
    if (button) {
      button.innerHTML = language === "hi" ? "EN <span>/</span> हि" : "हि <span>/</span> EN";
      button.setAttribute("aria-label", language === "hi" ? "Switch language to English" : "Switch language to Hindi");
    }
    try { localStorage.setItem("faa-language", language); } catch (_) { /* Storage may be unavailable. */ }
  };

  const languageButton = document.getElementById("languageToggle");
  let language = "en";
  try { language = localStorage.getItem("faa-language") === "hi" ? "hi" : "en"; } catch (_) { /* Use English. */ }
  setLanguage(language);
  languageButton?.addEventListener("click", () => {
    language = language === "en" ? "hi" : "en";
    setLanguage(language);
  });

  async function loadLatestRelease() {
    const status = document.getElementById("releaseStatus");
    const message = document.getElementById("releaseMessage");
    try {
      const response = await fetch(RELEASE_API, {
        headers: { Accept: "application/vnd.github+json" },
        cache: "no-store"
      });
      if (response.status === 404) {
        setText("releaseStatus", "First release is not published yet");
        setText("releaseVersion", "Coming soon");
        return;
      }
      if (!response.ok) throw new Error(`Release service returned ${response.status}`);
      const release = await response.json();
      if (!release || release.draft || !Array.isArray(release.assets)) throw new Error("Release data is incomplete");

      const assets = release.assets;
      platforms.forEach((platform) => {
        const asset = assets.find((item) => item.name.toLowerCase().endsWith(platform.ext));
        if (asset) enableDownload(platform, asset);
      });

      const date = release.published_at ? new Date(release.published_at) : null;
      setText("releaseStatus", release.tag_name ? `Latest release · ${release.tag_name}` : "Latest release available");
      setText("releaseVersion", release.tag_name || "Latest");
      setText("releaseDate", date && !Number.isNaN(date.valueOf()) ? date.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }) : "");
      const notes = document.getElementById("releaseNotes");
      if (notes && typeof release.html_url === "string" && release.html_url.startsWith("https://github.com/")) notes.href = release.html_url;

      const checksumAsset = assets.find((asset) => asset.name.toLowerCase() === "sha256sums");
      const checksumLink = document.getElementById("checksumsLink");
      if (checksumAsset && checksumLink && checksumAsset.browser_download_url) {
        const checksumUrl = new URL(checksumAsset.browser_download_url);
        if (checksumUrl.protocol === "https:" && checksumUrl.hostname === "github.com") {
          checksumLink.href = checksumUrl.href;
          checksumLink.hidden = false;
        }
      }

      const missing = platforms.filter((platform) => !assets.some((asset) => asset.name.toLowerCase().endsWith(platform.ext)));
      if (missing.length) {
        setText("releaseMessage", `Some installers are not attached to this release yet: ${missing.map((item) => item.ext.toUpperCase()).join(", ")}.`);
      } else {
        setText("releaseMessage", "All four platform installers are available in this release.");
      }
    } catch (error) {
      console.error("Unable to load First Aid Awareness release:", error);
      setText("releaseStatus", "Release information temporarily unavailable");
      setText("releaseMessage", "Please try again in a moment, or check the release page for availability.");
      if (status) status.setAttribute("data-state", "error");
    }
  }

  loadLatestRelease();
})();