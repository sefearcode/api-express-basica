const express = require('express');
const fs = require('fs');
const path = require('path');
const Joi = require('joi');

const app = express();
app.use(express.json());

// ===== Logging =====
const logDir = path.join(__dirname, 'logs');
if (!fs.existsSync(logDir)) fs.mkdirSync(logDir);
const logFile = path.join(logDir, 'operaciones.log');

app.use((req, res, next) => {
  fs.appendFile(
    logFile,
    `[${new Date().toISOString()}] ${req.method} ${req.url}\n`,
    () => {}
  );
  next();
});

// ===== Datos =====
let tareas = [
  { id: 1, titulo: 'Aprender Express', descripcion: 'Completar tutorial', completada: false },
  { id: 2, titulo: 'Crear API', descripcion: 'Endpoints REST', completada: true }
];
let siguienteId = 3;

// ===== Joi =====
const tareaSchema = Joi.object({
  titulo: Joi.string().min(3).required(),
  descripcion: Joi.string().allow(''),
  completada: Joi.boolean()
});

// ===== Rutas =====
app.get('/', (req, res) => {
  res.json({ mensaje: 'API Express extendida' });
});

app.get('/tareas', (req, res) => {
  res.json(tareas);
});

app.post('/tareas', (req, res) => {
  const { error, value } = tareaSchema.validate(req.body);
  if (error) return res.status(400).json({ error: error.details[0].message });

  const nueva = { id: siguienteId++, completada: false, ...value };
  tareas.push(nueva);
  res.status(201).json(nueva);
});

app.get('/estadisticas', (req, res) => {
  const total = tareas.length;
  const completadas = tareas.filter(t => t.completada).length;
  res.json({ total, completadas, pendientes: total - completadas });
});

app.get('/export/csv', (req, res) => {
  const csv =
    'id,titulo,descripcion,completada\n' +
    tareas.map(t => `${t.id},"${t.titulo}","${t.descripcion}",${t.completada}`).join('\n');

  res.setHeader('Content-Type', 'text/csv');
  res.setHeader('Content-Disposition', 'attachment; filename=tareas.csv');
  res.send(csv);
});

// ===== Servidor =====
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`🚀 API ejecutándose en http://localhost:${PORT}`);
});
