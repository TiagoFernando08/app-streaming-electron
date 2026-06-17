const { app, BrowserWindow } = require("electron");

function janela(){
    const j1 = new BrowserWindow({
        width: 800,
        height: 600,
        
    })
    janela.loadFile("index.html");
}

app.whenReady().then(janela);