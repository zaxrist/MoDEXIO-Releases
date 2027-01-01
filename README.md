# MoDEXIO

MoDEXIO is a local-first Windows file manager with workspace tools. Organize readable folders, search files and tags, keep saved workspace sets, attach metadata links, and manage backup and recovery from Settings.

The fresh application starts at version 3.0.0. Versions 2.x and earlier are obsolete. The app follows Windows File Explorer for file names, extensions, paths, Hidden attributes, file-use locks and Recycle Bin operations.

Drop files and folders into a workspace folder to review the import. Drag items between MoDEXIO folders to move them. Browser links can be added as web links. Folder and file attachments are stored as relationships and do not create additional shortcut files.

Use folder Refresh for changes in the visible folder or Scan whole workspace for full reconciliation. Backups include hidden files and folders. Delete sends local files and folders to the Windows Recycle Bin; Settings provides restore and stale-metadata cleanup.

Build with `dotnet build MoDexio.slnx -c Debug --artifacts-path "$env:TEMP\MoDexio-clean-build"`. Use the fresh sandbox profile under `%LOCALAPPDATA%\MoDexio\WorkspaceManager-Sandbox` for manual preview.
