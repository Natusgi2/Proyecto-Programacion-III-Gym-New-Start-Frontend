<script setup>
// Pantalla para registrar un socio nuevo.
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { api } from '../api.js';
import BackButton from '../components/BackButton.vue';

const router = useRouter();
const planes = ref([]);   // planes disponibles para elegir

// Ficha del formulario. planIds es una lista porque el socio puede tener varios planes.
const form = ref({
  email: '', nombre: '', apellido: '', nombreUsuario: '',
  password: '', confirmPassword: '', dni: '',
  telefono: '', fechaNacimiento: '',   // el Backend pide estos dos
  planIds: [],
});

// Al abrir la pantalla, traemos los planes para mostrarlos como chips.
onMounted(async () => {
  try { planes.value = await api.getPlanes(); }
  catch (e) { alert(e.message); }
});

// Marcar o desmarcar un plan (interruptor: si está lo saco, si no está lo agrego).
function togglePlan(id) {
  const i = form.value.planIds.indexOf(id);
  if (i === -1) form.value.planIds.push(id);
  else          form.value.planIds.splice(i, 1);
}

// crear() manda el socio nuevo al BFF.
async function crear() {
  try {
    await api.createSocio(form.value);  // pedido al BFF para crear el socio
    router.push({ name: 'socios' });    // si salió bien, volvemos al listado
  } catch (e) { alert(e.message); }     // si falla (ej: faltan datos), mostramos el motivo
}
</script>

<template>
  <BackButton :to="{ name: 'socios' }" fixed />

  <main class="registro">
    <div class="registro-avatar"><i class="fa-solid fa-plus"></i></div>

    <div class="registro-card">
      <h2 class="registro-title">Welcome to New <span>Start</span> Gym</h2>

      <!-- @submit.prevent evita que la página se recargue y llama a crear() -->
      <form @submit.prevent="crear" class="registro-form">
        <!-- Cada input se conecta con un campo de la ficha 'form' por medio de v-model -->
        <div class="form-field"><input type="email"    v-model="form.email"           placeholder="Email" required></div>
        <div class="form-field"><input type="text"     v-model="form.nombre"          placeholder="Nombre" required></div>
        <div class="form-field"><input type="text"     v-model="form.apellido"        placeholder="Apellido" required></div>
        <div class="form-field"><input type="text"     v-model="form.nombreUsuario"   placeholder="Nombre de Usuario" required></div>
        <div class="form-field"><input type="password" v-model="form.password"        placeholder="Password" required></div>
        <div class="form-field"><input type="password" v-model="form.confirmPassword" placeholder="Confirm Password" required></div>
        <div class="form-field"><input type="text"     v-model="form.dni"             placeholder="DNI" required></div>
        <div class="form-field"><input type="tel"      v-model="form.telefono"        placeholder="Teléfono"></div>
        <label class="chips-label">Fecha de nacimiento</label>
        <div class="form-field"><input type="date"     v-model="form.fechaNacimiento" required></div>

        <!-- Selector de planes (chips que se marcan/desmarcan al tocarlos) -->
        <div class="form-field form-field-chips">
          <label class="chips-label">Planes</label>
          <div class="chip-picker">
            <button type="button" v-for="p in planes" :key="p.id"
                    class="tag chip"
                    :class="{ 'chip-selected': form.planIds.includes(p.id) }"
                    @click="togglePlan(p.id)">
              {{ p.nombre }}
            </button>
          </div>
        </div>

        <button class="pill-btn registro-submit" type="submit">Crear cuenta</button>
      </form>
    </div>
  </main>
</template>

<style scoped>
.registro {
  display: flex; 
  align-items: center; 
  justify-content: center;
  gap: 60px; 
  min-height: 100vh; 
  padding: 100px 60px 40px;
}

.registro-avatar {
  width: 220px; 
  height: 220px; 
  border-radius: 50%;
  background: #bdbdbd;
  display: flex; 
  align-items: center; 
  justify-content: center;
  font-size: 64px; color: #888; flex-shrink: 0;
}

.registro-card {
  background: var(--bg-card); 
  border-radius: var(--radius);
  padding: 36px 44px; 
  width: 420px; 
  max-width: 100%;
}

.registro-title {
  font-size: 18px; 
  font-weight: 500; 
  text-align: center; 
  margin-bottom: 24px;
}

.registro-title span { 
  color: var(--accent); 
  font-weight: 700; 
}

.registro-form { 
  display: flex; 
  flex-direction: column; 
}

.form-field {
  margin-bottom: 20px;
  border-bottom: 1px solid rgba(255,255,255,.18);
}

.form-field:focus-within { 
  border-bottom-color: var(--accent); 
}

.form-field input, .form-field select {
  width: 100%; 
  background: transparent; 
  border: none;
  color: var(--text-dim); 
  font-size: 14px; 
  outline: none;
  padding: 8px 0; 
  font-family: inherit;
}

.form-field input::placeholder { 
  color: rgba(255,255,255,.4); 
}

.form-field input:focus, .form-field select:focus { 
  color: var(--text); 
}

/* Variante del form-field para el picker de chips (sin borde inferior) */
.form-field-chips {
  border-bottom: none; 
  margin-bottom: 24px;
}

.chips-label {
  display: block; 
  font-size: 13px; 
  color: var(--text-dim); 
  margin-bottom: 8px;
}

.chip-picker {
  display: flex; 
  flex-wrap: wrap; 
  gap: 8px;
}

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

.chip {
  background: #444; 
  color: var(--text-dim); 
  cursor: pointer;
  padding: 6px 14px;
}

.chip:hover { 
  background: #555; 
}

.chip-selected { 
  background: var(--accent); 
  color: #111; 
}

.registro-submit {
  width: 100%; 
  margin-top: 8px; 
  justify-content: center;
}

</style>
