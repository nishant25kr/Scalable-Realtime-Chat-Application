import http from "http";
import { initSocket } from "./src/socket/socket.js";
import express from "express";

const app = express();

app.get("/", (req, res) => {
  res.send("This is chat app server");
});

async function init() {
  const httpserver = http.createServer(app); 
  const PORT = process.env.PORT || 5050;     

  initSocket(httpserver);

  httpserver.listen(PORT, () => {
    console.log("Http server started at PORT:", PORT);
  });
}

init();
