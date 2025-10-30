let allData = [];
let filteredData = [];

// Función para obtener y mostrar los envíos
async function cargarSubmissions() {
  try {
    const res = await fetch('/api/get-submissions');
    
    if (!res.ok) {
      throw new Error(`Error HTTP: ${res.status}`);
    }
    
    allData = await res.json();
    filteredData = [...allData];
    actualizarEstadisticas();
    mostrarDatos();
  } catch (error) {
    console.error('Error al cargar submissions:', error);
    document.getElementById('tabla-body').innerHTML = '<tr><td colspan="11">Error al cargar los datos</td></tr>';
  }
}

function mostrarDatos() {
  const tbody = document.getElementById('tabla-body');
  tbody.innerHTML = '';

  if (filteredData.length === 0) {
    tbody.innerHTML = '<tr><td colspan="11" class="empty-state"><h3>No hay registros</h3><p>No se encontraron datos que coincidan con la búsqueda</p></td></tr>';
    return;
  }

  filteredData.forEach((item, index) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${index + 1}</td>
      <td>${item.dni || ''}</td>
      <td>${item.celular || ''}</td>
      <td>${item.departamento || ''}</td>
      <td>${item.provincia || ''}</td>
      <td>${item.distrito || ''}</td>
      <td>${item.direccion || ''}</td>
      <td>${item.referencia || ''}</td>
      <td>${item.correo || ''}</td>
      <td>${item.mensaje || ''}</td>
      <td>${item.fecha || item.timestamp || ''}</td>
    `;
    tbody.appendChild(tr);
  });
}

function actualizarEstadisticas() {
  const total = allData.length;
  const hoy = new Date().toDateString();
  
  const registrosHoy = allData.filter(item => {
    const fecha = item.fecha || item.timestamp;
    if (!fecha) return false;
    const fechaItem = new Date(fecha);
    return !isNaN(fechaItem) && fechaItem.toDateString() === hoy;
  }).length;
  
  let ultimoRegistro = '-';
  if (allData.length > 0) {
    const ultimaFecha = allData[allData.length - 1].fecha || allData[allData.length - 1].timestamp;
    if (ultimaFecha) {
      const fecha = new Date(ultimaFecha);
      ultimoRegistro = !isNaN(fecha) ? fecha.toLocaleTimeString() : '-';
    }
  }

  document.getElementById('total-registros').textContent = total;
  document.getElementById('registros-hoy').textContent = registrosHoy;
  document.getElementById('ultimo-registro').textContent = ultimoRegistro;
}

function filtrarDatos(termino) {
  if (!termino) {
    filteredData = [...allData];
  } else {
    filteredData = allData.filter(item => 
      Object.values(item).some(value => 
        value && value.toString().toLowerCase().includes(termino.toLowerCase())
      )
    );
  }
  mostrarDatos();
}

// Exportar a Excel usando SheetJS
function exportarExcel() {
  try {
    const table = document.getElementById('tabla-submissions');
    if (!table) {
      alert('No se encontró la tabla');
      return;
    }
    
    const tbody = document.getElementById('tabla-body');
    if (!tbody.children.length || tbody.innerHTML.includes('No hay registros')) {
      alert('No hay datos para exportar');
      return;
    }
    
    const wb = XLSX.utils.table_to_book(table, { sheet: 'Submissions' });
    const fecha = new Date().toISOString().split('T')[0];
    XLSX.writeFile(wb, `cobertura_${fecha}.xlsx`);
    alert('Archivo Excel exportado correctamente');
  } catch (error) {
    console.error('Error al exportar:', error);
    alert('Error al exportar el archivo Excel');
  }
}

// Limpiar registros
async function limpiarRegistros() {
  if (!confirm('¿Deseas eliminar todos los registros?')) return;
  try {
    const res = await fetch('/api/clear', { method: 'POST' });
    
    if (!res.ok) {
      throw new Error(`Error HTTP: ${res.status}`);
    }
    
    const result = await res.json();
    cargarSubmissions();
    alert(result.message || 'Registros eliminados correctamente');
  } catch (error) {
    console.error('Error al limpiar registros:', error);
    alert('Error al eliminar los registros');
  }
}

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
  cargarSubmissions();
  
  document.getElementById('btnExport').addEventListener('click', exportarExcel);
  document.getElementById('btnClear').addEventListener('click', limpiarRegistros);
  document.getElementById('btnRefresh').addEventListener('click', cargarSubmissions);
  
  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', (e) => {
    filtrarDatos(e.target.value);
  });
  
  // Auto-refresh cada 30 segundos
  setInterval(cargarSubmissions, 30000);
});
