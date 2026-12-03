# Subtotal de un pedido

Dos servicios en Node.js:

- entrada: recibe cantidad y precio (puerto 3000).
- procesador: calcula cantidad x precio (puerto 4000, solo interno).

## Requisitos

- Docker Desktop

## Ejecutar

```
cd docker
docker compose up --build
```

Ver contenedores:

```
docker compose ps
```

## Probar

```
curl "http://localhost:3000/subtotal?cantidad=3&precio=4"
```

Respuesta:

```
{"cantidad":3,"precio":4,"subtotal":12}
```

Para otros valores cambiar cantidad y precio en la URL. Tambien se puede abrir en el navegador.

## Recorrido

Cliente -> entrada (localhost:3000) -> procesador (procesador:4000) -> entrada -> cliente.

## Detener

```
docker compose down
```
