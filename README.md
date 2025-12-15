# API Express Básica

API REST básica desarrollada con **Node.js y Express** como ejercicio práctico de backend.

## 🚀 Funcionalidades

* CRUD de tareas
* Validación de datos con Joi
* Logging de operaciones en archivo
* Estadísticas de tareas
* Exportación de datos en formato CSV

## ▶️ Ejecución

```bash
npm install
npm run dev
```

Servidor disponible en:

```
http://localhost:3000
```

## 📌 Endpoints principales

* `GET /` Información de la API
* `GET /tareas` Listar tareas
* `POST /tareas` Crear tarea
* `GET /estadisticas` Ver estadísticas
* `GET /export/csv` Exportar tareas a CSV

## 🛠 Tecnologías

* Node.js
* Express
* Joi
* Nodemon

## 📂 Notas

Proyecto educativo. No usa base de datos, los datos se almacenan en memoria.
