const express = require('express');
const fs = require('fs');
const path = require('path');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

const DATA_DIR = path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'submissions.json');

// Crear directorio y archivo si no existen
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, '[]', 'utf-8');
}

// Guardar formulario
app.post('/api/submit', (req, res) => {
  try {
    // Validar datos requeridos
    const { dni, celular, departamento, provincia, distrito, direccion } = req.body;
    
    if (!dni || !celular || !departamento || !provincia || !distrito || !direccion) {
      return res.status(400).json({ message: 'Faltan campos obligatorios' });
    }
    
    // Validar formato DNI y celular
    if (!/^\d{8}$/.test(dni)) {
      return res.status(400).json({ message: 'DNI debe tener 8 dígitos' });
    }
    
    if (!/^9\d{8}$/.test(celular)) {
      return res.status(400).json({ message: 'Celular debe empezar con 9 y tener 9 dígitos' });
    }
    
    const submissions = JSON.parse(fs.readFileSync(DATA_FILE, 'utf-8') || '[]');
    const nuevaEntrada = { 
      ...req.body, 
      fecha: new Date().toLocaleString('es-PE', { 
        timeZone: 'America/Lima',
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      })
    };
    
    submissions.push(nuevaEntrada);
    fs.writeFileSync(DATA_FILE, JSON.stringify(submissions, null, 2));
    res.json({ message: 'Datos enviados correctamente ✅' });
  } catch (error) {
    console.error('Error al guardar datos:', error);
    res.status(500).json({ message: 'Error interno del servidor' });
  }
});

// Obtener envíos
app.get('/api/get-submissions', (req, res) => {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      return res.json([]);
    }
    
    const fileContent = fs.readFileSync(DATA_FILE, 'utf-8');
    const submissions = JSON.parse(fileContent || '[]');
    res.json(submissions);
  } catch (error) {
    console.error('Error al obtener datos:', error);
    res.status(500).json({ message: 'Error al obtener datos', error: error.message });
  }
});

// Limpiar envíos
app.post('/api/clear', (req, res) => {
  try {
    fs.writeFileSync(DATA_FILE, '[]', 'utf-8');
    res.json({ message: 'Registros eliminados correctamente 🗑️' });
  } catch (error) {
    console.error('Error al limpiar datos:', error);
    res.status(500).json({ message: 'Error al limpiar datos', error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Servidor activo en: http://localhost:${PORT}`);
  console.log(`📄 Formulario: http://localhost:${PORT}/cobertura.html`);
  console.log(`👨‍💼 Admin: http://localhost:${PORT}/admin.html`);
});
