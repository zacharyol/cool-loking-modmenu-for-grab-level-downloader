// Mod Menu Bookmarklet for Level Download
// Paste this code as a bookmarklet (javascript: prefix added when needed)

(function() {
  const style = `
    #modmenu-container {
      position: fixed;
      top: 20px;
      right: 20px;
      z-index: 10000;
      font-family: Arial, sans-serif;
    }
    
    .modmenu {
      background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
      border: 3px solid #00d4ff;
      border-radius: 8px;
      box-shadow: 0 0 20px rgba(0, 212, 255, 0.5), 0 0 40px rgba(0, 0, 0, 0.8);
      min-width: 300px;
      color: #00d4ff;
      font-weight: bold;
    }
    
    .modmenu-header {
      background: linear-gradient(90deg, #00d4ff, #0099cc);
      padding: 12px;
      border-radius: 5px 5px 0 0;
      text-align: center;
      font-size: 16px;
      font-weight: bold;
      color: #1a1a2e;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }
    
    .modmenu-close {
      background: #ff4444;
      color: white;
      border: none;
      border-radius: 50%;
      width: 24px;
      height: 24px;
      cursor: pointer;
      font-size: 16px;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    
    .modmenu-close:hover {
      background: #ff6666;
    }
    
    .modmenu-content {
      padding: 15px;
      max-height: 500px;
      overflow-y: auto;
    }
    
    .modmenu-section {
      margin-bottom: 15px;
    }
    
    .modmenu-label {
      font-size: 12px;
      color: #00ff00;
      margin-bottom: 5px;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    
    .modmenu-input {
      width: 100%;
      padding: 8px;
      background: #0f3460;
      border: 2px solid #00d4ff;
      color: #00d4ff;
      border-radius: 4px;
      box-sizing: border-box;
      margin-bottom: 8px;
    }
    
    .modmenu-input::placeholder {
      color: #0099cc;
    }
    
    .modmenu-input:focus {
      outline: none;
      border-color: #00ff00;
      box-shadow: 0 0 10px rgba(0, 255, 0, 0.3);
    }
    
    .modmenu-button {
      width: 100%;
      padding: 10px;
      background: linear-gradient(90deg, #00d4ff, #0099cc);
      color: #1a1a2e;
      border: none;
      border-radius: 4px;
      font-weight: bold;
      cursor: pointer;
      margin-bottom: 8px;
      text-transform: uppercase;
      letter-spacing: 1px;
      transition: all 0.3s;
    }
    
    .modmenu-button:hover {
      background: linear-gradient(90deg, #00ff00, #00cc00);
      box-shadow: 0 0 15px rgba(0, 255, 0, 0.5);
    }
    
    .modmenu-button:active {
      transform: scale(0.98);
    }
    
    .modmenu-button-secondary {
      background: linear-gradient(90deg, #ff6b6b, #ff5252);
    }
    
    .modmenu-button-secondary:hover {
      background: linear-gradient(90deg, #ff8888, #ff7777);
    }
    
    .modmenu-status {
      padding: 10px;
      background: #0f3460;
      border: 1px solid #00d4ff;
      border-radius: 4px;
      font-size: 12px;
      color: #00ff00;
      margin-top: 10px;
    }
    
    .modmenu-status.error {
      color: #ff4444;
    }
    
    .modmenu-status.success {
      color: #00ff00;
    }
  `;
  
  // Create or get container
  let container = document.getElementById('modmenu-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'modmenu-container';
    document.body.appendChild(container);
  }
  
  // Add styles
  if (!document.getElementById('modmenu-styles')) {
    const styleSheet = document.createElement('style');
    styleSheet.id = 'modmenu-styles';
    styleSheet.textContent = style;
    document.head.appendChild(styleSheet);
  }
  
  // Create menu
  const menu = document.createElement('div');
  menu.className = 'modmenu';
  menu.innerHTML = `
    <div class="modmenu-header">
      <span>⚙️ MOD MENU</span>
      <button class="modmenu-close" id="modmenu-close-btn">✕</button>
    </div>
    <div class="modmenu-content">
      <div class="modmenu-section">
        <div class="modmenu-label">🎮 Grab VR Level ID</div>
        <input type="text" id="grab-level-id" class="modmenu-input" placeholder="userid:levelid or URL">
      </div>
      
      <div class="modmenu-section">
        <div class="modmenu-label">Filename (optional)</div>
        <input type="text" id="grab-filename" class="modmenu-input" placeholder="level.json">
      </div>
      
      <button id="download-grab-level" class="modmenu-button">📥 Download Grab Level</button>
      <button id="fetch-details" class="modmenu-button">ℹ️ Fetch Level Details</button>
      
      <div class="modmenu-section">
        <div class="modmenu-label">Level Details</div>
        <div id="level-details" class="modmenu-input" style="background: #0f3460; border: 1px solid #00d4ff; padding: 10px; border-radius: 4px; color: #00d4ff; font-size: 11px; max-height: 150px; overflow-y: auto; word-break: break-word;"></div>
      </div>
      
      <div class="modmenu-section">
        <div class="modmenu-label">Batch Download (one per line)</div>
        <textarea id="batch-ids" class="modmenu-input" placeholder="userid:levelid&#10;userid:levelid&#10;userid:levelid..." style="height: 100px; resize: vertical;"></textarea>
      </div>
      
      <button id="batch-download" class="modmenu-button">📦 Batch Download Levels</button>
      
      <div id="modmenu-status" class="modmenu-status" style="display: none;"></div>
    </div>
  `;
  
  container.innerHTML = '';
  container.appendChild(menu);
  
  const statusDiv = document.getElementById('modmenu-status');
  
  function showStatus(message, type = 'info') {
    statusDiv.textContent = message;
    statusDiv.className = `modmenu-status ${type}`;
    statusDiv.style.display = 'block';
    if (type !== 'error') {
      setTimeout(() => {
        statusDiv.style.display = 'none';
      }, 3000);
    }
  }
  
  function parseLevelId(input) {
    // Handle formats like "userid:levelid" or direct URLs
    const match = input.match(/(\d+):(\d+)/);
    if (match) {
      return { userId: match[1], levelId: match[2] };
    }
    
    // Try parsing from grabvr.quest URL
    const urlMatch = input.match(/level=(\d+):(\d+)/);
    if (urlMatch) {
      return { userId: urlMatch[1], levelId: urlMatch[2] };
    }
    
    throw new Error('Invalid format. Use "userid:levelid" or a grabvr.quest URL');
  }
  
  async function getLevelDetails(userId, levelId) {
    const url = `https://api.slin.dev/grab/v1/details/${userId}/${levelId}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Failed to fetch level details: HTTP ${response.status}`);
    return response.json();
  }
  
  async function downloadGrabLevel(userId, levelId, downloadNum = 0, filename) {
    const url = `https://api.slin.dev/grab/v1/download/${userId}/${levelId}/${downloadNum}`;
    const response = await fetch(url);
    if (!response.ok) throw new Error(`Download failed: HTTP ${response.status}`);
    
    const data = await response.json();
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename || `level_${userId}_${levelId}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(link.href);
  }
  
  function downloadFile(url, filename) {
    return fetch(url)
      .then(response => {
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return response.json();
      })
      .then(data => {
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(link.href);
        return true;
      });
  }
  
  // Download Grab VR Level
  document.getElementById('download-grab-level').addEventListener('click', async () => {
    const input = document.getElementById('grab-level-id').value.trim();
    let filename = document.getElementById('grab-filename').value.trim();
    
    if (!input) {
      showStatus('Please enter a level ID or URL', 'error');
      return;
    }
    
    try {
      const { userId, levelId } = parseLevelId(input);
      
      if (!filename) {
        filename = `level_${userId}_${levelId}.json`;
      } else if (!filename.endsWith('.json')) {
        filename += '.json';
      }
      
      showStatus('⏳ Downloading...', 'info');
      await downloadGrabLevel(userId, levelId, 0, filename);
      showStatus(`✅ Downloaded: ${filename}`, 'success');
      document.getElementById('grab-level-id').value = '';
      document.getElementById('grab-filename').value = '';
    } catch (error) {
      showStatus(`❌ Error: ${error.message}`, 'error');
    }
  });
  
  // Fetch Level Details
  document.getElementById('fetch-details').addEventListener('click', async () => {
    const input = document.getElementById('grab-level-id').value.trim();
    const detailsDiv = document.getElementById('level-details');
    
    if (!input) {
      showStatus('Please enter a level ID or URL', 'error');
      return;
    }
    
    try {
      const { userId, levelId } = parseLevelId(input);
      showStatus('⏳ Fetching details...', 'info');
      const details = await getLevelDetails(userId, levelId);
      
      detailsDiv.textContent = JSON.stringify(details, null, 2);
      showStatus('✅ Details loaded', 'success');
    } catch (error) {
      detailsDiv.textContent = `Error: ${error.message}`;
      showStatus(`❌ Error: ${error.message}`, 'error');
    }
  });
  
  // Batch Download Grab Levels
  document.getElementById('batch-download').addEventListener('click', async () => {
    const ids = document.getElementById('batch-ids').value
      .split('\n')
      .map(id => id.trim())
      .filter(id => id.length > 0);
    
    if (ids.length === 0) {
      showStatus('Please enter at least one level ID', 'error');
      return;
    }
    
    showStatus(`⏳ Downloading ${ids.length} levels...`, 'info');
    
    let succeeded = 0;
    let failed = 0;
    
    for (let i = 0; i < ids.length; i++) {
      try {
        const { userId, levelId } = parseLevelId(ids[i]);
        const filename = `level_${userId}_${levelId}.json`;
        await downloadGrabLevel(userId, levelId, 0, filename);
        succeeded++;
      } catch (error) {
        console.error(`Failed to download level ${ids[i]}:`, error);
        failed++;
      }
      // Add delay between downloads to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 800));
    }
    
    showStatus(`✅ Completed: ${succeeded} succeeded, ${failed} failed`, 'success');
    if (failed === 0) {
      document.getElementById('batch-ids').value = '';
    }
  });
  
  // Close button
  document.getElementById('modmenu-close-btn').addEventListener('click', () => {
    container.remove();
  });
  
  showStatus('✅ Mod Menu loaded!', 'success');
})();
