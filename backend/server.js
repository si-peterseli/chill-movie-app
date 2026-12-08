import 'dotenv/config';

import sequelize from './src/config/database.js';
import app from "./src/app.js";

let server;

const start = async () => {
  await sequelize.authenticate();

  console.log('Koneksi MySQL berhasil');

  server = app.listen(process.env.PORT, () => {
    console.log(`Server berjalan di port ${process.env.PORT} (${process.env.NODE_ENV})`);
  });
};

start().catch((err) => {
  console.log('Gagal menjalankan server', { stack: err.stack });
  process.exit(1);
});