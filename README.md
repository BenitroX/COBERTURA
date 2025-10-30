<<<<<<< HEAD
# Sistema de Validación de Cobertura - Movistar

## Descripción
Sistema web para validar cobertura de servicios Movistar con formulario de registro y panel administrativo.

## Características
- ✅ Formulario de validación de cobertura
- ✅ Selección de ubicación (Departamento, Provincia, Distrito)
- ✅ Validación de DNI (8 dígitos) y celular (9 dígitos, inicia con 9)
- ✅ Panel administrativo para ver registros
- ✅ Exportación a Excel
- ✅ Limpieza de registros

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Iniciar el servidor:
```bash
node server.js
```

3. Abrir en el navegador:
- Formulario: http://localhost:3000/cobertura.html
- Admin: http://localhost:3000/admin.html

## Estructura del Proyecto
```
COBERETURA/
├── data/                    # Datos almacenados
│   └── submissions.json     # Registros del formulario
├── public/                  # Archivos públicos
│   ├── JS/
│   │   ├── guardar_datos.js # Lógica del admin
│   │   └── xlsx.full.min.js # Librería para Excel
│   ├── admin.html          # Panel administrativo
│   ├── cobertura.html      # Formulario principal
│   ├── movistar png.png    # Logo
│   └── peru_ubicaciones.json # Datos de ubicaciones
├── package.json            # Dependencias
├── server.js              # Servidor Express
└── README.md              # Este archivo
```

## Validaciones Implementadas
- DNI: Exactamente 8 dígitos numéricos
- Celular: 9 dígitos, debe empezar con 9
- Campos obligatorios: DNI, Celular, Departamento, Provincia, Distrito, Dirección
- Campos opcionales: Referencia, Correo, Mensaje

## Funcionalidades del Admin
- Ver todos los registros en tabla
- Exportar datos a Excel con fecha
- Limpiar todos los registros
- Manejo de errores mejorado

## Tecnologías Utilizadas
- Node.js + Express
- HTML5 + CSS3 + JavaScript
- SheetJS (para exportar Excel)
- JSON para almacenamiento

## Notas
- Los datos se almacenan en `data/submissions.json`
- El servidor crea automáticamente la carpeta `data` si no existe
- Las ubicaciones de Perú están precargadas en `peru_ubicaciones.json`
=======
# COBERTURA
>>>>>>> 9f5639531037aa47929b9ea56f7e41a658828530
