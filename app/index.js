var ws;

document.querySelector("#connect")?.addEventListener("click", (e) => {
  console.log("[Client: click connect]");
  connect();
});

document.querySelector("#disconnect")?.addEventListener("click", (e) => {
  console.log("[Client: click disconnect]");
  disconnect();
});

document.querySelector("#sendBtn")?.addEventListener("click", (e) => {
  const msg = document.querySelector("#sendMsg");
  sendMessage(msg?.value);
});

function connect() {
  ws = new WebSocket("ws://localhost:8080");

  ws.onopen = () => {
    console.log("[Client: open connection]");

    // Listen for messages sent by the server
    ws.onmessage = (event) => {
      console.log("[Client: receive message]", event.data);
    };
  };
}

function disconnect() {
  ws.close();

  ws.onclose = () => {
    console.log("[Client: close connection]");
  };
}

function sendMessage(message) {
  ws.send(message);
}
