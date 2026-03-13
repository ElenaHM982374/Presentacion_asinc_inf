const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Base de datos volátil
let productos = [
  { id: 1, nombre: "Laptop Pro", precio: 25000, categoria: "Tecnología" },
  { id: 2, nombre: "Mouse Ergonómico", precio: 850, categoria: "Accesorios" },
  { id: 3, nombre: "Teclado Mecánico RGB", precio: 1800, categoria: "Accesorios" },
  { id: 4, nombre: "Monitor 4K 27\"", precio: 7500, categoria: "Tecnología" },
  { id: 5, nombre: "Sony WH-1000XM5", precio: 6800, categoria: "Audio" }
];

// Rutas
app.get('/api/productos', (req, res) => {
  // Simulamos un pequeño retraso para apreciar el spinner
  setTimeout(() => res.json(productos), 1000);
});

app.post('/api/productos', (req, res) => {
  const { nombre, precio, categoria } = req.body;

  if (!nombre || isNaN(precio) || precio <= 0 || !categoria) {
    return res.status(400).json({ error: "Datos inválidos" });
  }

  const nuevoProducto = {
    id: Date.now(), // ID único basado en tiempo
    nombre: nombre.trim(),
    precio: Number(precio),
    categoria
  };

  productos.push(nuevoProducto);
  res.status(201).json({ mensaje: "Producto creado", producto: nuevoProducto });
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor listo en: http://localhost:${PORT}`);
});