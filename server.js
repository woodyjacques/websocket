const http = require("http");
const fs = require("fs");
const { WebSocketServer } = require("ws");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(fs.readFileSync("index.html"));
});

const wss = new WebSocketServer({ server });

wss.on("connection", (ws) => {
  ws.on("message", (mensaje) => {
    for (const cliente of wss.clients) {
      if (cliente.readyState === 1) cliente.send(mensaje.toString());
    }
  });
});

server.listen(3000, () => console.log("Abre http://localhost:3000"));