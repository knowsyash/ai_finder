import React, { useMemo, useState } from 'react';

function formatDate(value) {
  return new Date(value).toLocaleString();
}

function formatSize(bytes) {
  if (bytes < 1024) {
    return `${bytes} B`;
  }

  if (bytes < 1024 * 1024) {
    return `${(bytes / 1024).toFixed(1)} KB`;
  }

  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function matchesSearch(item, searchText) {
  if (!searchText) {
    return true;
  }

  const value = searchText.toLowerCase();
  return item.name.toLowerCase().includes(value) || item.path.toLowerCase().includes(value);
}

export default function App() {

  const [folderPath, setFolderPath] = useState('');
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [searchText, setSearchText] = useState('');
  const [status, setStatus] = useState('Pick a folder to start scanning.');
  const [loading, setLoading] = useState(false);

  
// ## Why These State Values Exist
// - `folderPath` keeps the chosen folder so the app knows which place is being scanned.
// - `items` stores the screenshots that were found after the scan finishes.
// - `selectedItem` stores the screenshot the user clicked so the preview panel can show it.
// - `searchText` stores the typed filter so the user can narrow the visible results.
// - `status` stores short app messages so the user knows what the app is doing.
// - `loading` helps show when the scan is still running.

// ## Simple Flow Reasoning
// - First the user picks a folder, so `folderPath` must remember it.
// - Then the scan runs, so `loading` and `status` tell the user what is happening.
// - When the scan finishes, `items` stores the found screenshots.
// - When the user clicks one result, `selectedItem` updates the preview panel.
// - When the user types in search, `searchText` filters what is shown.

// ## Why This Is Kept Simple
// - Each state value has one clear job.
// - The UI stays easy to read because the logic is split by purpose.
// - A small app does not need a heavy state system yet.
// - This keeps phase 1 clean and easy to change later.



  const filteredItems = useMemo(() => {
    return items.filter((item) => matchesSearch(item, searchText));
  }, [items, searchText]);
  
//   useMemo is a React helper that remembers a computed value.

// In this code, it remembers filteredItems so the app does not filter the screenshots again and again on every render.

// It only recalculates when items or searchText change

  async function handlePickFolder() {
    const chosenFolder = await window.desktopApi.pickFolder();

    if (!chosenFolder) {
      return;
    }

    setFolderPath(chosenFolder);
    setLoading(true);
    setStatus('Scanning screenshot folder...');

    try {
      const scannedItems = await window.desktopApi.scanFolder(chosenFolder);
      setItems(scannedItems);
      setSelectedItem(scannedItems[0] || null);
      setStatus(`Found ${scannedItems.length} screenshot(s).`);
    } catch (error) {
      setStatus('Could not scan the folder.');
    } finally {
      setLoading(false);
    }
  }

//   {In App.jsx:54, these three lines run after the folder scan finishes.

// setItems(scannedItems); puts all scanned screenshots into the app 
// so they can be shown in the results list.

// setSelectedItem(scannedItems[0] || null); picks the first screenshot 
// automatically so the preview panel has something to show right away
// .
// setStatus(\Found ${scannedItems.length} screenshot(s).`);` updates the m
// essage on screen so the user knows how many screenshots were found.

// In simple words: save results, show one preview, and tell the user 
// the scan is done.}

  function handleOpenItem(item) {
    setSelectedItem(item);
  }
//   When you click a screenshot card, handleOpenItem(item) runs, and setSelectedItem(item) makes that clicked screenshot the one shown in the preview panel.

// So it means:

// click screenshot
// select that screenshot
// show it in preview

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">Phase 1</p>
          <h1>Screenshot Finder</h1>
          <p className="subtitle">A simple desktop app for scanning one folder and browsing screenshots cleanly.</p>
        </div>

        <button className="primary-button" onClick={handlePickFolder}>
          {loading ? 'Scanning...' : 'Pick Folder'}
        </button>
      </header>

      <section className="toolbar">
        <div className="meta-card">
          <span className="meta-label">Folder</span>
          <strong>{folderPath || 'No folder selected'}</strong>
        </div>

        <div className="meta-card">
          <span className="meta-label">Status</span>
          <strong>{status}</strong>
        </div>

        <label className="search-box">
          <span>Search loaded screenshots</span>
          <input
            type="text"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Type file name or path"
          />
        </label>
      </section>

      <main className="content-grid">
        <section className="gallery-panel">
          <div className="panel-header">
            <h2>Results</h2>
            <p>{filteredItems.length} item(s)</p>
          </div>

          <div className="gallery-grid">
            {filteredItems.map((item) => (
              <button key={item.path} className="gallery-card" onClick={() => handleOpenItem(item)}>
                <img src={item.url} alt={item.name} />
                <div className="card-body">
                  <strong>{item.name}</strong>
                  <span>{formatDate(item.modifiedTime)}</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <aside className="preview-panel">
          <div className="panel-header">
            <h2>Preview</h2>
            <p>Selected screenshot</p>
          </div>

          {selectedItem ? (
            <div className="preview-card">
              <img src={selectedItem.url} alt={selectedItem.name} />
              <div className="preview-info">
                <strong>{selectedItem.name}</strong>
                <span>{selectedItem.path}</span>
                <span>{formatDate(selectedItem.modifiedTime)}</span>
                <span>{formatSize(selectedItem.size)}</span>
                <button className="secondary-button" onClick={() => window.desktopApi.openPath(selectedItem.path)}>
                  Open File Location
                </button>
              </div>
            </div>
          ) : (
            <div className="empty-state">
              <p>Select a folder and click a screenshot to preview it here.</p>
            </div>
          )}
        </aside>
      </main>
    </div>
  );
}
