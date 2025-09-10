// socket.js
import { Server } from "socket.io";

let io;

export const initSocket = (server) => {
    console.log("Socket init ...")
    io = new Server(server, {
        cors: {
            origin: "*",
        },
    });

    io.on("connection", (socket) => {
        console.log("User connected:", socket.id);

        socket.on("message", (msg) => {
            console.log("Message from client:", msg);
            io.emit("message", msg); 
        });

        socket.on("disconnect", () => {
            console.log("User disconnected:", socket.id);
        });
    });

    return io;
};

export const getIO = () => {
    if (!io) {
        throw new Error("Socket.io not initialized!");
    }
    return io;
};
