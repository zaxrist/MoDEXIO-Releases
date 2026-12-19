# MoDEXIO Studio

<p align="center">
  <img src="https://zaxrist.github.io/MoDEXIO-Releases/images/modexio-wordmark.png" alt="MoDEXIO Studio" width="300">
</p>

<p align="center">
  <strong>Engineering work, in order.</strong><br>
  A local-first workspace for connected engineering projects, parts, documents, revisions, and production planning on Windows.
</p>

<p align="center">
  <a href="https://github.com/zaxrist/MoDEXIO-Releases/releases/latest"><img alt="Latest release" src="https://img.shields.io/github/v/release/zaxrist/MoDEXIO-Releases?label=latest%20release&color=E31837"></a>
  <a href="https://github.com/zaxrist/MoDEXIO-Releases/releases"><img alt="Downloads" src="https://img.shields.io/github/downloads/zaxrist/MoDEXIO-Releases/total?label=downloads&color=232C38"></a>
  <img alt="Windows x64" src="https://img.shields.io/badge/Windows-10%20%7C%2011%20x64-3978C5">
  <img alt="Local-first" src="https://img.shields.io/badge/data-local--first-27856A">
</p>

<p align="center">
  <a href="https://github.com/zaxrist/MoDEXIO-Releases/releases/latest/download/MoDEXIO-Studio-Setup.msi"><strong>Download the guided Windows installer</strong></a>
  ·
  <a href="https://github.com/zaxrist/MoDEXIO-Releases/releases/latest">View all releases</a>
  ·
  <a href="https://zaxrist.github.io/MoDEXIO-Releases/">Open the product website</a>
</p>

## Overview

MoDEXIO Studio helps engineering teams keep project context and technical records together. Use one workspace to organize RPM projects, product records, parts, assemblies, fixtures, manufacturing documents, and controlled revisions.

The application is designed for local work. It stores its SQLite database and application data on the PC, with managed files in a configurable work folder. Documents can be **Imported** as managed copies or **Linked** at their existing external location. You choose the file handling mode before confirming.

## Screenshots

### Project dashboard

![MoDEXIO Studio dashboard in the light theme](https://zaxrist.github.io/MoDEXIO-Releases/screenshots/dashboard-light.png)

### Document history

![MoDEXIO Studio document history in the light theme](https://zaxrist.github.io/MoDEXIO-Releases/screenshots/documents-light.png)

<details>
  <summary>View the dark theme</summary>

  ![MoDEXIO Studio dashboard in the dark theme](https://zaxrist.github.io/MoDEXIO-Releases/screenshots/dashboard-dark.png)
</details>

## Features

- **Project workspace** — Keep an active RPM visible, review project activity, recent documents, milestones, and next actions.
- **Parts and product structure** — Maintain text part numbers, product relationships, and revision-aware bills of material.
- **Document control** — Import or link NX, STEP, Office, PDF, image, and other engineering files. Track revisions, checkouts, status changes, and history.
- **Review workflow** — Move records through configured Draft, In Review, Approved, Released, Obsolete, Superseded, and Archived states with an audit trail.
- **Fixtures and manufacturing** — Connect fixtures, reusable operations, production lines, capacity estimates, and risk records to engineering work.
- **Search and recovery** — Search records, detect missing or changed files, archive and restore records, and use database backups and workspace recovery tools.
- **Project and part images** — Add profile or thumbnail images in record forms. Images stay separate from the document library.
- **Light and dark themes** — Use the Windows theme or select a fixed appearance.
- **Tray access** — Keep MoDEXIO in the notification area when closing the window, then reopen it or exit from the tray menu.
- **Software updates** — Check stable releases from this repository. In-app updates ask before applying and back up the database before restarting.
- **Exports** — Generate CSV, Excel, PDF, and PowerPoint-ready reports from workspace information.

## Download and install

1. Download the [latest Windows x64 guided MSI installer](https://github.com/zaxrist/MoDEXIO-Releases/releases/latest/download/MoDEXIO-Studio-Setup.msi).
2. Run the MSI and choose per-user installation (no administrator access) or per-machine installation (available to all Windows users and requires administrator access). The installer adds Desktop and Start Menu shortcuts. Windows chooses the standard installation folder for the selected scope.
3. Start **MoDEXIO Studio** from the Start menu.
4. Choose a work folder and appearance when the first-run setup opens.

For a one-click install, use the Velopack `*-Setup.exe` asset on the [Releases page](https://github.com/zaxrist/MoDEXIO-Releases/releases). It installs per-user without an interactive location wizard. The guided MSI lets you choose the Windows install scope; choose the separate Work folder on first launch for your engineering files.

The [Releases page](https://github.com/zaxrist/MoDEXIO-Releases/releases) contains installers, portable ZIP packages, release notes, and SHA-256 checksums. The portable ZIP is for manual launch and does not update itself in place.

> Windows may show a publisher or reputation prompt because the current installer is not code-signed. Check the release asset and SHA-256 checksum before installing.

## Getting started

1. Create a project and enter its RPM reference and project details.
2. Add products and parts. Enter part numbers as text to preserve leading zeros.
3. Add engineering files as Imported or Linked, then map them to a project, part, assembly, or document type.
4. Use document history to check out, check in, revise, and review engineering files.
5. Use global search, project activity, and the dashboard to return to current work.
6. Configure backups and restore options in Settings before moving your workspace or PC.

Read the full [user guide](https://zaxrist.github.io/MoDEXIO-Releases/#guide) for the workflow, file handling, updates, and frequently asked questions.

## Data, backups, and moving to another PC

The SQLite database is stored at `%LOCALAPPDATA%\MoDexio\Studio\MoDexio.db`. Managed project files are stored in the configured **Work folder**, which can be somewhere else on disk.

To move to another PC, create a database backup in **Settings → Database & recovery** and copy the managed work folder. Restore the database on the new PC, then reconnect or migrate the work folder through **Settings → Work folder**. Keep the original database and files until the destination has been verified.

## Updates

MoDEXIO checks stable releases from this repository through Velopack. Choose **Settings → Software updates → Check for updates**, or turn on startup checks. Before applying an update, MoDEXIO shows the version, asks for confirmation, backs up the database, downloads the update, and restarts.

## Release information

- Releases and update packages are published on the [MoDEXIO-Releases page](https://github.com/zaxrist/MoDEXIO-Releases/releases).
- The latest version and release notes are linked from the [latest stable release](https://github.com/zaxrist/MoDEXIO-Releases/releases/latest).
- SHA-256 checksums are included with release assets.
- The app is built for Windows x64 as a self-contained .NET WPF application.

## Help and feedback

- Browse the [user guide and FAQ](https://zaxrist.github.io/MoDEXIO-Releases/).
- Report a problem in [GitHub Issues](https://github.com/zaxrist/MoDEXIO-Releases/issues). Include your MoDEXIO version and steps to reproduce. Please remove confidential project names, CAD, drawings, and supplier data from screenshots or attachments.
- Visit the [source repository](https://github.com/zaxrist/MoDEXIO) for engineering details.

---

<p align="center"><sub>MoDEXIO Studio · Local-first engineering workspace for Windows · Created by <a href="https://github.com/zaxrist">Zackris</a></sub></p>
