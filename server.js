const { createServer } = require("http");
const { parse } = require("url");
const next = require("next");
const { Server } = require("socket.io");

const dev = process.env.NODE_ENV !== "production";
const hostname = "0.0.0.0";
const port = 3000;
const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const httpServer = createServer((req, res) => {
    try {
      const parsedUrl = parse(req.url, true);
      handle(req, res, parsedUrl);
    } catch (err) {
      console.error("Error occurred handling", req.url, err);
      res.statusCode = 500;
      res.end("internal server error");
    }
  });

  const io = new Server(httpServer);

  let currentSlide = 0;
  let isPresenting = false;

  io.on("connection", (socket) => {
    console.log("Client connected:", socket.id);
    
    // Send current state to new connections
    socket.emit("presentation_state", { currentSlide, isPresenting });

    socket.on("start_presentation", () => {
      isPresenting = true;
      io.emit("presentation_state", { currentSlide, isPresenting });
    });

    socket.on("stop_presentation", () => {
      isPresenting = false;
      currentSlide = 0;
      io.emit("presentation_state", { currentSlide, isPresenting });
    });

    socket.on("change_slide", (slideIndex) => {
      currentSlide = slideIndex;
      // Broadcast to all clients
      io.emit("presentation_state", { currentSlide, isPresenting });
    });

    socket.on("disconnect", () => {
      console.log("Client disconnected:", socket.id);
    });
  });

  httpServer.once("error", (err) => {
    console.error(err);
    process.exit(1);
  });

  httpServer.listen(port, () => {
    console.log(`> Ready on http://${hostname}:${port}`);
  });
});
