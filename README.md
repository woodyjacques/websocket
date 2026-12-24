# Chat WebSocket

Chat en tiempo real hecho con Node.js y la librería [`ws`](https://github.com/websockets/ws). Un servidor HTTP sirve la página y un servidor WebSocket reenvía cada mensaje a todos los clientes conectados.

## Requisitos

- Node.js 18 o superior

## Instalación

```bash
git clone https://github.com/woodyjacques/websocket.git
cd websocket
npm install
```

## Uso

```bash
node server.js
```

Abre http://localhost:3000 en dos o más pestañas y escribe un mensaje: aparecerá en todas al instante.

## Estructura

```
.
├── server.js    # Servidor HTTP + WebSocket (puerto 3000)
├── index.html   # Interfaz del chat
└── package.json
```

## Cómo funciona

1. `server.js` levanta un servidor HTTP que responde con `index.html`.
2. Sobre ese mismo servidor se monta un `WebSocketServer`.
3. Cuando un cliente envía un mensaje, el servidor lo reenvía a todos los clientes con la conexión abierta.
4. El navegador recibe el mensaje y lo agrega a la lista del chat.

## Licencia

ISC
