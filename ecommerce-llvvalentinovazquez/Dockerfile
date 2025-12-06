FROM node:18 

WORKDIR /app

COPY package*.json ./

# AJUSTE CRÍTICO: Limpieza de caché antes de la instalación para forzar la resolución correcta
RUN npm cache clean --force && npm install

COPY . .

RUN npm run build

EXPOSE 3000

CMD ["node", "dist/main"]