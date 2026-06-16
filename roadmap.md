# Roadmap

## Goal
Build a simple desktop app that finds screenshots by what is inside the image, not by file name.

## Simple Stack
- Electron for the desktop shell
- React with JavaScript for the UI
- Python only for background AI tasks if needed later
- SQLite for local file data
- Vector search for image similarity

## Phase 1: Define the MVP
- Pick one folder to scan first.
- Search screenshots by image content.
- Show results with preview, file name, and date.
- Keep the first version small and easy to test.

## Phase 2: Build the Desktop Shell
- Create the Electron app window.
- Connect Electron with the React UI.
- Add basic navigation and layout.
- Keep the app simple and local.

## Phase 3: Build the Search Screen
- Make a clean search box.
- Add folder select and date filter.
- Show screenshot cards in a simple grid.
- Keep components small and reusable.

## Phase 4: Add Screenshot Indexing
- Scan the selected folder.
- Save file path, date, and basic info.
- Prepare screenshots for search.
- Keep indexing in the background.

## Phase 5: Add Content Search
- Compare screenshot content using embeddings.
- Return the most similar images.
- Mix text from screenshots if needed.
- Keep search fast and easy to understand.

## Phase 6: Add Result Filtering
- Filter by folder.
- Filter by date range.
- Sort by best match first.
- Keep filters simple and visible.

## Phase 7: Add Preview and Open
- Show a larger preview for each result.
- Open the file location from the result card.
- Let the user quickly inspect matches.
- Keep the action flow short.

## Phase 8: Clean Code Structure
- Use small functions.
- Keep logic separated by feature.
- Avoid unnecessary libraries.
- Use simple file names and clear component names.

## Phase 9: Improve Performance
- Index only changed files.
- Cache search data locally.
- Keep UI responsive while searching.
- Avoid heavy work inside the React UI.

## Phase 10: Final Polish
- Improve spacing and readability.
- Add loading states and empty states.
- Test the app on a normal folder size.
- Package the app for desktop use.

## End Result
A simple, clean desktop screenshot finder that is easy to build, easy to read, and easy to maintain.
