// Mostrar y ocultar información extra
function mostrarInfo(){
  const info = document.getElementById('extraInfo');
  if(info.style.display==='none' || info.style.display===''){
    info.style.display='block';
  } else {
    info.style.display='none';
  }
}

// Gráfico de causas
const ctx = document.getElementById('causasChart');
new Chart(ctx,{
  type:'bar',
  data:{
    labels:['Falta de oportunidades','Baja formación','Desintegración familiar','Infraestructura','Pérdida de interés'],
    datasets:[{
      label:'Causas principales (%)',
      data:[35,25,20,10,10],
      backgroundColor:['#0f6f9b','#20a87b','#16a34a','#38bdf8','#fbbf24']
    }]
  },
  options:{
    responsive:true,
    plugins:{legend:{display:false}}
  }
});

// Gráfico de estadísticas
const ctx2 = document.getElementById('statsChart');
new Chart(ctx2, {
  type: 'doughnut',
  data: {
    labels: ['Desempleo juvenil', 'Desempleo adulto', 'Trabajo informal', 'Empleo formal'],
    datasets: [{
      data: [45, 25, 20, 10],
      backgroundColor: ['#20a87b', '#0f6f9b', '#60a5fa', '#94a3b8']
    }]
  },
  options: {
    responsive: true,
    plugins: {
      legend: { position: 'bottom' }
    }
  }
});

// Formulario de contacto
function enviarFormulario(e){
  e.preventDefault();
  document.getElementById('respuesta').innerText="✅ ¡Gracias por tu mensaje!";
  e.target.reset();
}

// Botón volver arriba
const btnTop = document.getElementById('btnTop');

btnTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Mostrar/ocultar el botón según el scroll
window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    btnTop.style.display = 'block';
  } else {
    btnTop.style.display = 'none';
  }
});


// Contador de visitas
let visitas = localStorage.getItem('visitas');
if(!visitas){visitas=0;}
visitas++;
localStorage.setItem('visitas', visitas);
document.getElementById('contador').innerText="Visitas: "+visitas;
