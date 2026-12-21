# MoDEXIO Studio

<p align="center"><img src="https://zaxrist.github.io/MoDEXIO-Releases/images/modexio-wordmark.png" alt="MoDEXIO Studio" width="300"></p>

<p align="center"><strong>A Windows file manager on steroids for engineering work.</strong><br>Build flexible folder systems, search files and tags, track to-dos, and keep your workspace in order.</p>

<p align="center"><a href="https://github.com/zaxrist/MoDEXIO-Releases/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/zaxrist/MoDEXIO-Releases?label=latest%20release&color=E31837"></a> <img alt="Windows x64" src="https://img.shields.io/badge/Windows-10%20%7C%2011%20x64-3978C5"></p>

<p align="center"><a href="https://github.com/zaxrist/MoDEXIO-Releases/releases/latest/download/MoDEXIO-Studio-Setup.msi"><strong>Download the guided installer</strong></a> · <a href="https://zaxrist.github.io/MoDEXIO-Releases/">Product site and user guide</a></p>

## Organize engineering work your way

Create workspace folders for projects, OEM parts, general work, FMEA, FAI, drawings, and any other category you need. Add nested folders and files without being forced into fixed project or product forms.

Drop files and folders from Windows Explorer into a MoDEXIO folder to review the import first. The review shows the destination, duplicate names, and what will be added. Add a numbered copy when a name already exists, or skip it. Dragging items between MoDEXIO folders moves them. Drop onto the amber-highlighted folder; locked, archived, same-folder, and descendant targets are rejected before any change. Files do not receive folder drops. Use **Replace file** from the file menu to update a registered file while keeping its metadata.

Drag a registered file from MoDEXIO to another app to share its real file path. Dragging a folder to Windows Explorer copies its folder tree and files. Browser links can be dropped into MoDEXIO as web shortcuts; a page thumbnail is added when the site provides one. Windows `.lnk` shortcuts can be imported and opened through Windows.

Folders and files can have descriptions and searchable tags. Use category icons, thumbnails, favorites, shortcuts, global search, archive and restore, folder locks, and to-dos to keep work easy to find.

MoDEXIO stores workspace metadata in SQLite and manages local files and web links. It supports folder trees, card and details views, quick sidebar groups, date and time preferences, scheduled full workspace backups, restore, and Velopack updates.

## Screenshots

These screenshots show a development build with fictional Atlas 240 sample data. Select any image to open it at full size.

| Workspace and to-dos | Folder cards | Global search |
| :---: | :---: | :---: |
| [<img src="https://zaxrist.github.io/MoDEXIO-Releases/screenshots/atlas-workspace.png" alt="Atlas workspace and to-do list" width="260">](https://zaxrist.github.io/MoDEXIO-Releases/screenshots/atlas-workspace.png) | [<img src="https://zaxrist.github.io/MoDEXIO-Releases/screenshots/atlas-folders.png" alt="MoDEXIO folder cards" width="260">](https://zaxrist.github.io/MoDEXIO-Releases/screenshots/atlas-folders.png) | [<img src="https://zaxrist.github.io/MoDEXIO-Releases/screenshots/atlas-search.png" alt="MoDEXIO search in Graphite theme" width="260">](https://zaxrist.github.io/MoDEXIO-Releases/screenshots/atlas-search.png) |

## Install

1. Download and run the guided MSI installer.
2. Choose installation scope and shortcuts in the installer.
3. On first launch, choose the workspace location.

Your database is stored under `%LOCALAPPDATA%\MoDexio\Studio`. Back up the database and workspace files before moving to another PC. The Releases page includes installers, portable ZIP, release notes, and checksums.

## Updates

MoDEXIO checks stable Velopack releases from this repository. You can check manually in Settings or enable startup checks. Confirm before an update is applied.

## Help

Read the [product guide](https://zaxrist.github.io/MoDEXIO-Releases/#guide), browse [releases](https://github.com/zaxrist/MoDEXIO-Releases/releases), or report an issue in [GitHub Issues](https://github.com/zaxrist/MoDEXIO-Releases/issues). Remove confidential engineering data from screenshots and attachments.

<p align="center"><sub>Created by <a href="https://github.com/zaxrist">Zackris</a></sub></p>
