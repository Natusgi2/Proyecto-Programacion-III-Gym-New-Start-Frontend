<script setup>
// Pantalla de socios: lista con buscador, dar de alta/baja la cuota y editar sus planes.
import { ref, computed, onMounted } from 'vue';
import { api } from '../api.js';
import BackButton from '../components/BackButton.vue';
import Modal      from '../components/Modal.vue';   // se usa para el selector de planes del socio

const socios   = ref([]);     // los socios que se muestran
const planes   = ref([]);     // todos los planes (para el selector)
const busqueda = ref('');     // lo que se escribe en el buscador

// Datos del selector de planes (la ventanita con los chips):
const modalPlanes = ref(false);   // abierto / cerrado
const socioPlanes = ref(null);    // a qué socio le estamos tocando los planes
const planesPick  = ref([]);      // ids de los planes marcados en ese momento

// El backend manda el estado como texto ("Activo" / "Pendiente" / "Inactivo").
// asi que traducimo a un nombre mas intruitivo
const textoEstado = {
  Activo:    'Al día',
  Pendiente: 'Pendiente',
  Inactivo:  'Vencido',
};

// Al abrir la pantalla, cargamos los datos.
onMounted(cargar);

// cargar() trae del BFF primero los socios y después los planes.
async function cargar() {
  try {
    socios.value = await api.getSocios();
    planes.value = await api.getPlanes();
  } catch (e) { alert(e.message); }
}

// filtrados: lista calculada automáticamente según lo que se escribe en el buscador.
// computed = como una hoja de cálculo: se recalcula sola cada vez que 'busqueda' o 'socios' cambian.
const filtrados = computed(() => {
  const q = busqueda.value.toLowerCase().trim();   // lo que se escribió, en minúsculas y sin espacios sobrantes
  if (!q) return socios.value;                     // si no escribió nada, mostramos todos
  return socios.value.filter(s => {
    const planNames = s.suscripciones.map(x => x.planNombre).join(' ');             // los nombres de sus planes, juntos
    return `${s.nombreCompleto} ${s.dni} ${planNames}`.toLowerCase().includes(q);   // ¿el texto buscado aparece ahí?
  });
});

// ----- Estado de la cuota -----
// Dar de alta: dejamos la cuota "Al día" (estado 0).
async function darDeAlta(s) {
  try {
    await api.setSocioEstado(s.id, 0);
    cargar();                          // recargamos para ver el cambio de color en el cartelito
  } catch (e) { alert(e.message); }
}

// Dar de baja: pedimos confirmación y, si dice que sí, borramos al socio.
async function darDeBaja(s) {
  if (!confirm(`¿Dar de baja a "${s.nombreCompleto}"?`)) return;   // ventana Aceptar/Cancelar
  try {
    await api.deleteSocio(s.id);
    cargar();                          // recargamos: el socio ya no aparece
  } catch (e) { alert(e.message); }
}

// ----- Planes del socio (chip "+") -----
// Abrir el selector copiando los planes que el socio ya tiene.
function abrirPlanes(s) {
  socioPlanes.value = s;
  planesPick.value  = [...(s.PlanIds || [])];   // copia, para no tocar al socio hasta que se guarde
  modalPlanes.value = true;
}

// Marcar o desmarcar un plan como un interruptor, si está se saca, si no está se agrega
function togglePlan(id) {
  const i = planesPick.value.indexOf(id);
  if (i === -1) planesPick.value.push(id);
  else          planesPick.value.splice(i, 1);
}

// Guardar en el BFF los planes elegidos para ese socio.
async function guardarPlanes() {
  if (planesPick.value.length === 0) return alert('Elegí al menos un plan');
  try {
    await api.setSocioPlanes(socioPlanes.value.id, planesPick.value);
    modalPlanes.value = false;   // cerramos la ventanita
    cargar();                    // recargamos para ver los planes nuevos
  } catch (e) { alert(e.message); }
}
</script>

<template>
  <BackButton :to="{ name: 'panel' }" fixed />

  <div class="page">
    <div class="socios-top">
      <div class="search-wrap">
        <!-- Buscador: v-model lo conecta con 'busqueda' y la lista se filtra sola -->
        <input type="text" class="search-input" v-model="busqueda"
               placeholder="Buscar por nombre, DNI o plan...">
        <i class="fa-solid fa-magnifying-glass search-icon"></i>
      </div>
      <router-link class="pill-btn" :to="{ name: 'socio-registro' }">
        <i class="fa-solid fa-user-plus"></i>&nbsp;Registrar nuevo socio
      </router-link>
    </div>

    <div class="socios-grid">
      <div v-if="filtrados.length === 0" class="empty-state">
        <i class="fa-solid fa-users fa-2x"></i><span>No hay socios</span>
      </div>

      <!-- Una tarjeta por cada socio del listado filtrado -->
      <div v-for="s in filtrados" :key="s.id" class="socio-card">
        <div class="socio-avatar"><i class="fa-solid fa-person"></i></div>

        <div class="socio-info">
          <div class="socio-name">{{ s.nombreCompleto }}</div>
          <div class="socio-tags">
            <span v-for="sus in s.suscripciones" :key="sus.id" class="tag">{{ sus.planNombre }}</span>
            <!-- Chip "+" : abre el selector de planes de ese socio -->
            <button class="tag tag-add" @click="abrirPlanes(s)" title="Agregar/quitar planes">+</button>
            <span class="estado-badge" :class="'estado-' + s.estadoSocio">{{ textoEstado[s.estadoSocio] }}</span>
          </div>
        </div>

        <div class="socio-actions">
          <!-- Boton verde: dar de alta al socio -->
          <button class="icon-btn icon-btn-green" @click="darDeAlta(s)" title="Dar de alta">
            <i class="fa-solid fa-plus"></i>
          </button>
          <!-- Boton rojo: dar de baja al socio -->
          <button class="icon-btn icon-btn-red" @click="darDeBaja(s)" title="Dar de baja">
            <i class="fa-solid fa-minus"></i>
          </button>
        </div>
      </div>
    </div>

    <!-- Ventana para elegir los planes del socio -->
    <Modal v-model="modalPlanes">
      <h2>Planes de {{ socioPlanes?.nombreCompleto }}</h2>
      <p>Tocá para agregar o quitar.</p>
      <div class="chip-picker">
        <!-- Un chip por cada plan; queda resaltado si está dentro de la selección -->
        <button v-for="p in planes" :key="p.id"
                class="tag chip"
                :class="{ 'chip-selected': planesPick.includes(p.id) }"
                @click="togglePlan(p.id)">
          {{ p.nombre }}
        </button>
      </div>
      <div class="modal-btns">
        <button class="pill-btn outline" @click="modalPlanes = false">Cancelar</button>
        <button class="pill-btn" @click="guardarPlanes">Guardar</button>
      </div>
    </Modal>
  </div>
</template>

<style scoped>
.socios-top {
  display: flex; 
  align-items: center; 
  justify-content: center;
  gap: 20px; 
  margin-bottom: 36px; 
  flex-wrap: wrap;
}

.search-wrap { 
  position: relative; 
  flex: 1; 
  max-width: 820px; 
  min-width: 280px; 
}

.search-input {
  width: 100%; 
  background: #d0d0d0; 
  border: none;
  border-radius: 40px; 
  padding: 16px 56px 16px 28px;
  font-size: 16px; color: #222; 
  outline: none; 
  font-family: inherit;
}

.search-input::placeholder { 
  color: #888; 
}

.search-icon {
  position: absolute; 
  right: 22px; 
  top: 50%; 
  transform: translateY(-50%);
  color: #555; 
  pointer-events: none;
}

.socios-grid {
  display: grid; 
  grid-template-columns: repeat(2, 1fr);
  gap: 24px; 
  max-width: 1400px; 
  margin: 0 auto;
}

.socio-card {
  display: flex; 
  align-items: center; 
  gap: 18px;
  background: #5a5a5a; 
  border-radius: var(--radius);
  padding: 20px 26px; 
  min-height: 96px;
}
.socio-card:hover { background: #646464; }

.socio-avatar {
  width: 64px; 
  height: 64px; 
  border-radius: 50%;
  background: #8ab4cc; 
  color: #fff; 
  font-size: 28px;
  display: flex; 
  align-items: center; 
  justify-content: center;
  flex-shrink: 0;
}

.socio-info { 
  flex: 1; 
  min-width: 0; 
}

.socio-name {
  font-size: 17px; 
  font-weight: 600; 
  margin-bottom: 10px;
  white-space: nowrap; 
  overflow: hidden; 
  text-overflow: ellipsis;
}

.socio-tags { 
  display: flex; 
  gap: 8px; 
  flex-wrap: wrap; 
  align-items: center; }

.tag {
  background: var(--accent); 
  color: #111;
  font-size: 12px; 
  font-weight: 700;
  padding: 4px 14px; 
  border-radius: 20px;
  border: none; 
  font-family: inherit;
}
/* Chip "+" para agregar planes al socio */
.tag-add {
  padding: 4px 10px; 
  cursor: pointer; 
  line-height: 1;
}

.tag-add:hover { 
  background: #e0b414; 
}

/* Botones de acción a la derecha (verde arriba, rojo abajo) */
.socio-actions { 
  display: flex; 
  flex-direction: column; 
  gap: 8px; 
}

.icon-btn {
  width: 42px; 
  height: 42px; 
  border-radius: 10px;
  border: none; 
  color: #fff; 
  font-size: 17px; 
  cursor: pointer;
  display: flex; 
  align-items: center; 
  justify-content: center;
}

.icon-btn-green       { background: var(--success); }
.icon-btn-green:hover { background: #3d9640; }
.icon-btn-red         { background: var(--danger); }
.icon-btn-red:hover   { background: #c74c34; }

.estado-badge {
  font-size: 11px; 
  font-weight: 700; 
  padding: 4px 12px;
  border-radius: 20px; 
  text-transform: uppercase;
}

.estado-Activo    { background: rgba(76,175,80,.2);  color: var(--success); }
.estado-Pendiente { background: rgba(245,197,24,.2); color: var(--accent);  }
.estado-Inactivo  { background: rgba(224,93,68,.2);  color: var(--danger);  }

/* Picker de planes en el modal */
.chip-picker {
  display: flex; 
  flex-wrap: wrap; 
  gap: 10px;
  justify-content: center; 
  margin-bottom: 24px;
}

.chip {
  background: #444; 
  color: var(--text-dim); 
  cursor: pointer;
  padding: 8px 16px; 
  font-size: 13px;
}

.chip:hover { 
  background: #555; 
}

.chip-selected {
  background: var(--accent); 
  color: #111;
}

</style>
