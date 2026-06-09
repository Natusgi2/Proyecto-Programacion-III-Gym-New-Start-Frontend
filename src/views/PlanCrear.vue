<script setup>
// Pantalla para crear un plan nuevo.
import { ref } from 'vue';               // ref = una caja reactiva (acá guarda la ficha del formulario)
import { useRouter } from 'vue-router';  // para cambiar de pantalla después de guardar
import { api } from '../api.js';
import BackButton from '../components/BackButton.vue';

const router = useRouter();

// La ficha del formulario: cada campo se conecta con un input del HTML.
const form = ref({ nombre: '', descripcion: '', diasPorSemana: null, precio: null });

// guardar() se dispara al enviar el formulario: manda el plan nuevo al BFF.
async function guardar() {
  try {
    await api.createPlan(form.value);    // pedido al BFF para crear el plan
    router.push({ name: 'planes' });     // si salió bien, volvemos al listado (ahí se ve el nuevo plan)
  } catch (e) { alert(e.message); }      // si falla, mostramos el motivo
}
</script>

<template>
  <div class="page">
    <BackButton :to="{ name: 'planes' }" />

    <div class="form-wrap">
      <div class="form-card">
        <div class="form-card-title">Crear <span>plan</span></div>

        <!-- @submit.prevent evita que la página se recargue y llama a guardar() -->
        <form @submit.prevent="guardar">
          <!-- Cada input se conecta con un campo de la ficha 'form' por medio de v-model -->
          <div class="form-field"><input type="text"   v-model="form.nombre"               placeholder="Nombre"></div>
          <div class="form-field"><input type="text"   v-model="form.descripcion"          placeholder="Descripción"></div>
          <div class="form-field"><input type="number" v-model.number="form.diasPorSemana" placeholder="Dias habilitados" min="1" max="7"></div>
          <div class="form-field"><input type="number" v-model.number="form.precio"        placeholder="Precio mensual" min="0"></div>

          <div class="form-actions">
            <button class="pill-btn" type="submit">Cargar plan &nbsp;<i class="fa-solid fa-plus"></i></button>
          </div>
        </form>
      </div>
    </div>
  </div>
</template>

<style scoped>
.form-wrap { 
  display: flex;
  justify-content: center; 
  padding-top: 20px; 
}

.form-card {
  background: var(--bg-card); 
  border-radius: var(--radius);
  padding: 44px 52px; width: 520px;
}

.form-card-title {
  text-align: center; 
  font-size: 26px; 
  font-weight: 700; 
  margin-bottom: 36px;
}

.form-card-title span { 
  color: var(--accent); 
}

.form-field {
  margin-bottom: 28px;
  padding-bottom: 6px;
  border-bottom: 1.5px solid rgba(255,255,255,.15);
}

.form-field:focus-within { 
  border-bottom-color: rgba(245,197,24,.6);
}

.form-field input {
  width: 100%; 
  background: transparent; 
  border: none;
  color: var(--text-dim); 
  font-size: 16px; 
  outline: none;
  padding: 6px 0; 
  font-family: inherit;
}

.form-field input::placeholder { 
  color: rgba(255,255,255,.22); 
}

.form-field input:focus{ 
  color: var(--text); 
}

.form-actions { 
  display: flex; 
  justify-content: center; 
  margin-top: 36px; 
  }
  
</style>
