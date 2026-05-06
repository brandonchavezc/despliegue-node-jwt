const http = require("http");
require("dotenv").config();

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(`
    <h1>Aplicación desplegada correctamente</h1>
    <p>Laboratorio N° 8 - Despliegue de aplicaciones con JWT</p>
    <p>Servidor ejecutándose en producción.</p>
  `);
});

server.listen(PORT, () => {
  console.log(`Servidor ejecutándose en el puerto ${PORT}`);
});