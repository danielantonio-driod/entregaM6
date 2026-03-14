# Node & Express Web App - Módulo 6

> **Repositorio:** [https://github.com/danielantonio-driod/entregaM6](https://github.com/danielantonio-driod/entregaM6)

Este repositorio contiene la primera parte del proyecto final integrador correspondiente al Módulo 6 del curso de Backend.

## Objetivo
Implementar los cimientos de una aplicación backend profesional en Node.js utilizando el framework Express. Se incluye el manejo de rutas, uso de middlewares para servir contenido estático y para registrar eventos de persistencia básica (archivos planos), y lectura de variables de entorno (dotenv) para la configuración inicial.

## Requisitos del Sistema
- **Node.js**: v18.0.0 o superior
- **NPM**: v10.0.0 o superior

## Instrucciones de Instalación
1. Clonar el repositorio.
2. Ejecutar `npm install` para instalar las dependencias (Express y dotenv) así como devDependencies (nodemon).
3. Duplicar el archivo `.env.example` y renombrarlo a `.env`. Ajustar el puerto si se desea (por defecto, 3000).

## Ejemplos de Uso
- **Iniciar servidor en producción (o normal)**: `npm start`
- **Iniciar en modo desarrollo con recarga automática**: `npm run dev`

Una vez iniciado el servidor, las rutas disponibles son:
- `http://localhost:3000/` : Retorna la vista HTML de bienvenida (dinámicamente servida).
- `http://localhost:3000/status` : Retorna un objeto JSON con el estado del servidor (timestamp).

## Justificaciones y Decisiones de Estructura
- **Archivo Principal (`index.js`)**: Se eligió utilizar `index.js` como punto de entrada de la aplicación ya que es la convención predeterminada de npm (definida como "main" en package.json) y facilita identificar el archivo que levanta el servidor y declara middlewares de uso global antes de cargar las rutas.
- **Estructura de Carpetas**:
  - `routes/`: Contiene `index.routes.js` para desacoplar el enrutamiento del archivo principal `index.js`.
  - `controllers/`: Contiene `main.controller.js`, encargándose explícitamente de la lógica y separando responsabilidad sobre el armado de las respuestas HTML/JSON.
  - `middlewares/`: Alberga el middleware de persistencia en `logger.middleware.js`, dejando el código más modular.
  - `logs/`: Directorio donde se almacenan persistencias en plano, para que el sistema de archivos no ensucie la raíz.
  - `public/`: Donde se sirven los estáticos, como el documento HTML.
- **Persistencia en Planos**:
  - Empleamos un Middleware personalizado que intercepta cada visita e invoca a `fs.appendFile` para guardar fecha, hora y ruta llamada en `logs/log.txt`.
- **Scripts Npm**: Se definen los estándar `start` (node) y `dev` (nodemon) por su amplio nivel de adopción para inicialización de servidores JS.
