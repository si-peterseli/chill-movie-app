import 'dotenv/config';
import app from "./src/app.js";

let server;

const start = () => {
  server = app.listen(process.env.PORT, () => {
    console.log(`Server berjalan di port ${process.env.PORT} (${process.env.NODE_ENV})`);
  });
};

start();