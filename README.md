# 🛒 Proyecto4 - E‑commerce

## 🎯 Objetivo del Proyecto
Desarrollar una aplicación web de **e‑commerce** en la cual el usuario pueda:
- Registrarse y loguearse 🔑
- Explorar productos 📦
- Agregar productos a un carrito 🛒
- Finalizar la compra ✅

Este proyecto busca simular un flujo completo de compra en línea, aplicando buenas prácticas de arquitectura backend y frontend.

---

## 💻 Tecnologías utilizadas
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=fff&style=for-the-badge)
![NestJS](https://img.shields.io/badge/NestJS-E0234E?logo=nestjs&logoColor=fff&style=for-the-badge)
![Node.js](https://img.shields.io/badge/Node.js-339933?logo=node.js&logoColor=fff&style=for-the-badge)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-336791?logo=postgresql&logoColor=fff&style=for-the-badge)
![TypeORM](https://img.shields.io/badge/TypeORM-007ACC?logo=typeorm&logoColor=fff&style=for-the-badge)


---

## ⚙️ Requisitos para instalar
1. Tener instalado [Node.js](https://nodejs.org/) y [npm](https://www.npmjs.com/).
2. Tener instalado [PostgreSQL](https://www.postgresql.org/download/).
3. Clonar este repositorio:
   ```bash
   git clone https://github.com/LVVALENTINOVAZQUEZ/Proyecto4.git

4.    **Instalar dependencias**
  
   ```bash
    npm install
   ```

5. **Configurar variables de entorno en un archivo**
```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=tu_password
DB_NAME=ecommerce
CLOUDINARY_API_KEY=tu_api_key
CLOUDINARY_API_SECRET=tu_api_secret
CLOUDINARY_CLOUD_NAME=tu_cloud_name
JWT_SECRET=tu_clave_secreta
PORT=3001
```
## ▶️ Cómo ejecutar localmente

1. **Modo desarrollo con recarga automática**
   ```bash
   npm run start:dev
   ```
2. **Compilar TypeScript**
   ```bash
   npm run build
   ```
3. **Ejecutar build compilado**
   ```bash
   npm start
   ```
   ## 🧪 Testing
1. **Ejecutar Test unitarios**
   ```bash
   npm test
   ```
2. **Test en modo Watch**
   ```bash
   npm run test:watch
   ```
  ## 📌 Notas adicionales
- El proyecto usa **Cloudinary** para subir imágenes de productos.  
- La autenticación se realiza con **JWT**, y el sistema incluye **roles y guards** para proteger rutas según el tipo de usuario.  
- La documentación de la API está disponible vía **Swagger** en `/api`.
- El proyecto incluye configuración completa para testing con **Jest**, **ts-jest** y **Supertest**, pero aún no se han implementado pruebas unitarias ni end-to-end.              
