# Examen interciclo - Subtotal de un pedido

Aplicacion con dos servicios HTTP hechos en Node.js (sin librerias externas):

- **entrada**: recibe cantidad y precio, puerto 3000 (publicado al host).
- **procesador**: calcula cantidad x precio, puerto 4000 (solo red interna).

## Requisitos

- Docker Desktop
- Docker Compose

## Estructura

```
entrada/server.js
procesador/server.js
dockerfile
docker/compose.yaml
```

## Ejecucion

```
cd docker
docker compose up --build
```

Ver los contenedores:

```
docker compose ps
```

## Prueba

Navegador:

```
http://localhost:3000/subtotal?cantidad=3&precio=4
```

curl:

```
curl "http://localhost:3000/subtotal?cantidad=3&precio=4"
```

Resultado:

```
{"cantidad":3,"precio":4,"subtotal":12}
```

Para probar otros valores se cambian cantidad y precio en la URL, por ejemplo `?cantidad=5&precio=2.5`.

## Recorrido de la solicitud

El cliente llama a entrada en localhost:3000, entrada llama a procesador en `http://procesador:4000/calcular`, procesador calcula el subtotal y devuelve el JSON a entrada, y entrada se lo devuelve al cliente.

## Detener

```
docker compose down
```
