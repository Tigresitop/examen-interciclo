FROM node:20-alpine

ARG SERVICIO

WORKDIR /app

COPY ${SERVICIO}/server.js .

CMD ["node", "server.js"]
