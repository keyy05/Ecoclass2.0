/* ── DATOS INICIALES ───────────────────────────────────────── */
const salones = [
  { id:1,  nombre:'Salón A-101', edificio:'Edificio A', luz:true,  clima:true,  tiempo:'1:45:30', timerClass:'green'  },
  { id:2,  nombre:'Salón A-102', edificio:'Edificio A', luz:true,  clima:false, tiempo:'0:28:10', timerClass:'yellow' },
  { id:3,  nombre:'Salón A-103', edificio:'Edificio A', luz:false, clima:false, tiempo:null,       timerClass:'gray'   },
  { id:4,  nombre:'Salón B-201', edificio:'Edificio B', luz:true,  clima:true,  tiempo:'0:12:05', timerClass:'red'    },
  { id:5,  nombre:'Salón B-202', edificio:'Edificio B', luz:true,  clima:false, tiempo:'1:00:00', timerClass:'green'  },
  { id:6,  nombre:'Salón B-203', edificio:'Edificio B', luz:false, clima:false, tiempo:null,       timerClass:'gray'   },
  { id:7,  nombre:'Lab C-301',   edificio:'Edificio C', luz:true,  clima:true,  tiempo:'1:55:00', timerClass:'green'  },
  { id:8,  nombre:'Lab C-302',   edificio:'Edificio C', luz:false, clima:true,  tiempo:'0:05:30', timerClass:'red'    },
  { id:9,  nombre:'Salón D-401', edificio:'Edificio D', luz:false, clima:false, tiempo:null,       timerClass:'gray'   },
  { id:10, nombre:'Salón D-402', edificio:'Edificio D', luz:true,  clima:true,  tiempo:'0:45:20', timerClass:'yellow' },
  { id:11, nombre:'Aula Magna',  edificio:'Rectoría',   luz:false, clima:false, tiempo:null,       timerClass:'gray'   },
  { id:12, nombre:'Sala Cómputo',edificio:'Edificio C', luz:true,  clima:true,  tiempo:'1:30:00', timerClass:'green'  },
];

let filtroActual = 'all';

/* ── SESIÓN ─────────────────────────────────────────────────── */
window.addEventListener('DOMContentLoaded', () => {
  const user = JSON.parse(sessionStorage.getItem('ecoclass_user') || '{"nombre":"Admin","usuario":"admin"}');
  const initials = user.nombre.split(' ').map(w => w[0]).join('').slice(0,2).toUpperCase();
  document.getElementById('sbAvatar').textContent   = initials;
  document.getElementById('sbUsername').textContent = user.nombre;
  renderSalones();
});

function logout() {
  sessionStorage.removeItem('ecoclass_user');
  window.location.href = 'login.html';
}

/* ── RENDER ─────────────────────────────────────────────────── */
function renderSalones() {
  const query = document.getElementById('searchInput').value.toLowerCase();
  const grid  = document.getElementById('salonesGrid');

  let lista = salones.filter(s => {
    const matchFiltro = filtroActual === 'all' ? true
      : filtroActual === 'on'  ? (s.luz || s.clima)
      : !(s.luz || s.clima);
    const matchSearch = s.nombre.toLowerCase().includes(query) || s.edificio.toLowerCase().includes(query);
    return matchFiltro && matchSearch;
  });

  /* KPIs */
  const encendidos = salones.filter(s => s.luz || s.clima).length;
  document.getElementById('kpiTotal').textContent  = salones.length;
  document.getElementById('kpiOn').textContent     = encendidos;
  document.getElementById('kpiOff').textContent    = salones.length - encendidos;
  document.getElementById('sbBadge').textContent   = encendidos;

  const totalDisp  = salones.length * 2;
  const activoDisp = salones.reduce((a, s) => a + (s.luz ? 1 : 0) + (s.clima ? 1 : 0), 0);
  document.getElementById('kpiConsumo').textContent = Math.round(activoDisp / totalDisp * 100) + '%';

  document.getElementById('countLabel').textContent =
    lista.length === salones.length
      ? `Mostrando todos los salones`
      : `Mostrando ${lista.length} de ${salones.length} salones`;

  if (lista.length === 0) {
    grid.innerHTML = `<div class="empty-state">
      <svg width="48" height="48" viewBox="0 0 48 48" fill="none" style="margin:0 auto 12px;display:block;">
        <circle cx="24" cy="24" r="20" stroke="#D1D5DB" stroke-width="2"/>
        <path d="M16 24h16M24 16v16" stroke="#D1D5DB" stroke-width="2" stroke-linecap="round"/>
      </svg>
      <p>No se encontraron salones con ese criterio.</p>
    </div>`;
    return;
  }

  grid.innerHTML = lista.map(s => {
    const allOff = !s.luz && !s.clima;
    return `
    <div class="salon-card ${allOff ? 'all-off' : ''}" id="card-${s.id}">
      <div class="salon-card-top">
        <div>
          <div class="salon-name">${s.nombre}</div>
          <div class="salon-building">${s.edificio}</div>
        </div>
        <div class="status-dot ${(s.luz || s.clima) ? 'dot-on' : 'dot-off'}"></div>
      </div>

      ${s.tiempo ? `
      <div class="timer-badge ${s.timerClass}">
        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
          <circle cx="5" cy="5" r="4" stroke="currentColor" stroke-width="1.2"/>
          <path d="M5 3v2l1.5 1.5" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
        </svg>
        ${s.tiempo} restantes
      </div>` : `
      <div class="timer-badge gray">Sin temporizador activo</div>`}

      <div class="salon-devices">
        <!-- Luz -->
        <div class="device-row">
          <div class="device-info">
            <div class="device-icon" style="background:${s.luz ? '#FEF9C3' : '#F3F4F6'};">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M7 1v1M7 12v1M1 7H2M12 7h1M3.2 3.2l.7.7M10.1 10.1l.7.7M3.9 10.8l-.7.7M10.8 3.2l-.7.7" stroke="${s.luz ? '#CA8A04' : '#9CA3AF'}" stroke-width="1.2" stroke-linecap="round"/>
                <circle cx="7" cy="7" r="2.5" stroke="${s.luz ? '#CA8A04' : '#9CA3AF'}" stroke-width="1.2"/>
              </svg>
            </div>
            <div>
              <div class="device-name">Iluminación</div>
              <div class="device-sub">${s.luz ? 'Encendida' : 'Apagada'}</div>
            </div>
          </div>
          <label class="toggle">
            <input type="checkbox" ${s.luz ? 'checked' : ''} onchange="toggleDevice(${s.id}, 'luz', this.checked)"/>
            <div class="toggle-track"></div>
          </label>
        </div>

        <!-- Clima -->
        <div class="device-row">
          <div class="device-info">
            <div class="device-icon" style="background:${s.clima ? '#E0F2FE' : '#F3F4F6'};">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 5h10M2 9h10M5 2c0 1.5-2 2.5-2 4s2 2.5 2 4M9 2c0 1.5-2 2.5-2 4s2 2.5 2 4" stroke="${s.clima ? '#0284C7' : '#9CA3AF'}" stroke-width="1.2" stroke-linecap="round"/>
              </svg>
            </div>
            <div>
              <div class="device-name">Aire acondicionado</div>
              <div class="device-sub">${s.clima ? 'Encendido' : 'Apagado'}</div>
            </div>
          </div>
          <label class="toggle">
            <input type="checkbox" ${s.clima ? 'checked' : ''} onchange="toggleDevice(${s.id}, 'clima', this.checked)"/>
            <div class="toggle-track"></div>
          </label>
        </div>
      </div>

      <button class="btn-off-all" onclick="apagarSalon(${s.id})" ${allOff ? 'disabled style="opacity:0.4;cursor:not-allowed;"' : ''}>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
          <path d="M6 1v3.5M4 2.5A4.5 4.5 0 106 10.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/>
        </svg>
        Apagar todo el salón
      </button>
    </div>`;
  }).join('');
}

/* ── ACCIONES ───────────────────────────────────────────────── */
function toggleDevice(id, device, value) {
  const salon = salones.find(s => s.id === id);
  if (!salon) return;
  salon[device] = value;
  if (!salon.luz && !salon.clima) { salon.tiempo = null; salon.timerClass = 'gray'; }
  showToast(`${salon.nombre} · ${device === 'luz' ? 'Iluminación' : 'A/C'} ${value ? 'encendida' : 'apagada'}`);
  renderSalones();
}

function apagarSalon(id) {
  const salon = salones.find(s => s.id === id);
  if (!salon) return;
  salon.luz = false; salon.clima = false;
  salon.tiempo = null; salon.timerClass = 'gray';
  showToast(`${salon.nombre} apagado completamente ✓`);
  renderSalones();
}

function apagarTodos() {
  salones.forEach(s => { s.luz = false; s.clima = false; s.tiempo = null; s.timerClass = 'gray'; });
  showToast('Todos los salones han sido apagados ✓');
  renderSalones();
}

function filterBy(tipo) {
  filtroActual = tipo;
  ['all', 'on', 'off'].forEach(t => {
    document.getElementById('f-' + t)?.classList.toggle('active', t === tipo);
  });
  renderSalones();
}

/* ── TOAST ──────────────────────────────────────────────────── */
function showToast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 2800);
}
