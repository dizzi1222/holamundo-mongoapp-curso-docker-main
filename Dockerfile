# COMANDOS PREVIO EN DOCKER [1]:
# docker create -p 27017:27017 --name monguito -e MONGO_INITDB_ROOT_USERNAME=diego -e MONGO_INITDB_ROOT_PASSWORD=12345678 mongo:4.4
# '''''''''''''''''''''''''''''''''
FROM node:18

RUN mkdir -p /home/app

COPY . /home/app

EXPOSE 3000

CMD ["node", "/home/app/index.js"]
