const { app, BrowserWindow, Menu, session } = require('electron');

const WIDTH = 644;
const HEIGHT = 483;
const URL = 'https://weather.com/retro/';
const resetCity = process.argv.includes('--reset-city');

const INJECT_CSS = `
  body { -webkit-app-region: drag; }
  button, a, input, select, [role="listbox"], [role="option"], li {
    -webkit-app-region: no-drag;
  }
`;

const INJECT_JS = `
(function() {
  if (window.__retrocastInjected) return;
  window.__retrocastInjected = true;

  const CONFIGURED_KEY = 'retrocast-configured';
  const listened = new WeakSet();

  function findButton(text) {
    return Array.from(document.querySelectorAll('button'))
      .find(b => {
        const label = (b.getAttribute('aria-label') || '') + ' ' + b.textContent;
        return label.toLowerCase().includes(text);
      });
  }

  // Mark as configured when user manually clicks Start for the first time
  setInterval(() => {
    const btn = findButton('start retrocast');
    if (btn && !listened.has(btn)) {
      listened.add(btn);
      btn.addEventListener('click', () => {
        localStorage.setItem(CONFIGURED_KEY, 'true');
      });
    }
  }, 500);

  // First launch: open the city picker so user can choose their location
  if (!localStorage.getItem(CONFIGURED_KEY)) {
    const openPicker = setInterval(() => {
      const btn = findButton('change location');
      if (btn) {
        btn.click();
        clearInterval(openPicker);
      }
    }, 1000);
  }

  // Returning user: auto-click Start whenever it appears (including between loops)
  setInterval(() => {
    if (!localStorage.getItem(CONFIGURED_KEY)) return;
    const btn = findButton('start retrocast');
    if (btn) btn.click();
  }, 1000);
})();
`;

function createWindow() {
  const win = new BrowserWindow({
    width: WIDTH,
    height: HEIGHT,
    frame: false,
    resizable: true,
    fullscreenable: true
  });

  win.setAspectRatio(WIDTH / HEIGHT);
  Menu.setApplicationMenu(null);

  const load = () => win.loadURL(URL);

  if (resetCity) {
    session.defaultSession.clearStorageData().then(load);
  } else {
    load();
  }

  const inject = () => {
    win.webContents.insertCSS(INJECT_CSS);
    win.webContents.executeJavaScript(INJECT_JS);
  };

  win.webContents.on('did-finish-load', inject);
  win.webContents.on('did-navigate-in-page', inject);
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) createWindow();
});
