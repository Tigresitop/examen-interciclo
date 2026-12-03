const http = require('http');

const PUERTO = 3000;
const URL_PROCESADOR = process.env.URL_PROCESADOR || 'http://procesador:4000';

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, 'http://localhost');

  if (url.pathname !== '/subtotal') {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: 'usar /subtotal?cantidad=3&precio=4' }));
  }

  const cantidad = url.searchParams.get('cantidad');
  const precio = url.searchParams.get('precio');

  if (cantidad === null || precio === null) {
    res.writeHead(400, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ error: 'faltan cantidad o precio' }));
  }

  try {
    const respuesta = await fetch(`${URL_PROCESADOR}/calcular?cantidad=${cantidad}&precio=${precio}`);
    const datos = await respuesta.json();
    console.log('entrada: respuesta de procesador', datos);
    res.writeHead(respuesta.status, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify(datos));
  } catch (err) {
    console.log('entrada: error al llamar a procesador', err.message);
    res.writeHead(502, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'no se pudo conectar con procesador' }));
  }
});

server.listen(PUERTO, () => {
  console.log('entrada escuchando en el puerto ' + PUERTO);
});
