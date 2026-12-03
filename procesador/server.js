const http = require('http');

const PUERTO = 4000;

const server = http.createServer((req, res) => {
  const url = new URL(req.url, 'http://localhost');

  if (url.pathname !== '/calcular') {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: 'ruta no encontrada' }));
  }

  const cantidad = Number(url.searchParams.get('cantidad'));
  const precio = Number(url.searchParams.get('precio'));

  if (isNaN(cantidad) || isNaN(precio)) {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: 'cantidad y precio deben ser numeros' }));
  }

  const subtotal = cantidad * precio;
  console.log(`procesador: ${cantidad} x ${precio} = ${subtotal}`);

  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ cantidad, precio, subtotal }));
});

server.listen(PUERTO, () => {
  console.log('procesador escuchando en el puerto ' + PUERTO);
});
