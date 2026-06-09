const { app, BrowserWindow, Tray, Menu, nativeImage } = require('electron')
const path = require('path')

let mainWindow
let tray

// جلوگیری از باز شدن چند نمونه
const gotTheLock = app.requestSingleInstanceLock()
if (!gotTheLock) {
  app.quit()
}

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 1100,
    height: 750,
    title: 'سروش',
    icon: path.join(__dirname, 'icon.png'),
                                 webPreferences: {
                                   preload: path.join(__dirname, 'preload.js'),
                                 nodeIntegration: false,
                                 contextIsolation: true,
                                 partition: 'persist:soroush',
                                 }
  })

  mainWindow.loadURL('https://web.splus.ir')

  mainWindow.on('close', (event) => {
    if (!app.isQuitting) {
      event.preventDefault()
      mainWindow.hide()
    }
  })
}

function createTray() {
  const icon = nativeImage.createFromPath(path.join(__dirname, 'icon.png'))
  tray = new Tray(icon.resize({ width: 22, height: 22 }))

  const contextMenu = Menu.buildFromTemplate([
    { label: 'باز کردن سروش', click: () => mainWindow.show() },
                                             { type: 'separator' },
                                             {
                                               label: 'خروج', click: () => {
                                                 app.isQuitting = true
                                                 app.quit()
                                               }
                                             }
  ])

  tray.setToolTip('سروش')
  tray.setContextMenu(contextMenu)

  tray.on('click', () => {
    mainWindow.isVisible() ? mainWindow.hide() : mainWindow.show()
  })
}

app.whenReady().then(() => {
  createWindow()
  createTray()
})

app.on('second-instance', () => {
  if (mainWindow) {
    mainWindow.show()
  }
})

app.on('window-all-closed', (e) => e.preventDefault())
