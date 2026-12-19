const repository = "zaxrist/MoDEXIO-Releases";
const releasePage = `https://github.com/${repository}/releases`;
document.getElementById("year").textContent = new Date().getFullYear();

async function loadLatestRelease() {
  const title = document.getElementById("release-title");
  const status = document.getElementById("release-status");
  const installer = document.getElementById("installer-link");
  const archive = document.getElementById("zip-link");
  const checksum = document.getElementById("checksum");
  try {
    const response = await fetch(`https://api.github.com/repos/${repository}/releases/latest`, {
      headers: { Accept: "application/vnd.github+json" }
    });
    if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
    const release = await response.json();
    const assets = release.assets || [];
    const setup = assets.find(asset => /-Setup\.exe$/i.test(asset.name));
    const zip = assets.find(asset => /win-x64\.zip$/i.test(asset.name));
    const hash = assets.find(asset => /Setup\.exe\.sha256$/i.test(asset.name));
    title.textContent = `MoDEXIO Studio ${release.tag_name.replace(/^v/i, "")}`;
    status.textContent = `Stable release · ${new Date(release.published_at).toLocaleDateString()} · Windows x64`;
    if (setup) {
      installer.href = setup.browser_download_url;
      installer.setAttribute("aria-disabled", "false");
      installer.classList.remove("disabled");
      installer.innerHTML = `Download setup <span aria-hidden="true">↓</span> <small>${(setup.size / 1048576).toFixed(0)} MB</small>`;
    } else {
      status.textContent += " · Installer asset not found; open all release assets.";
    }
    if (zip) archive.href = zip.browser_download_url;
    else archive.href = release.html_url;
    if (hash) {
      checksum.innerHTML = `Installer SHA-256: <code>${hash.name}</code> · <a href="${hash.browser_download_url}">view checksum</a>`;
    } else checksum.textContent = "Verify the release assets and publisher before installing.";
  } catch (error) {
    title.textContent = "Download MoDEXIO Studio";
    status.textContent = "The latest release could not be loaded right now. Browse all releases to choose a download.";
    installer.href = releasePage;
    installer.classList.remove("disabled");
    installer.setAttribute("aria-disabled", "false");
    archive.href = releasePage;
    checksum.textContent = "Downloads and release notes are hosted on GitHub.";
  }
}
loadLatestRelease();
