<script setup>
// Pantalla que lista todos los planes (solo para mirar).
import { ref, onMounted } from 'vue';     // ref = caja reactiva / onMounted = "apenas aparece la pantalla"
import { api } from '../api.js';          // la ventanilla para pedirle datos al BFF
import BackButton from '../components/BackButton.vue';
import PlanCard   from '../components/PlanCard.vue';

// Caja donde guardamos los planes. Cuando se llena, la pantalla se dibuja sola.
const planes = ref([]);

// Apenas se abre la pantalla, le pedimos al BFF la lista de planes.
onMounted(async () => {
  try { planes.value = await api.getPlanes(); }   // pedimos y guardamos en la caja
  catch (e) { alert(e.message); }                 // si algo falla, lo avisamos
});
</script>

<template>
  <BackButton :to="{ name: 'panel' }" fixed />

  <div class="page">
    <div class="cards-grid">
      <!-- Mensaje por si todavía no hay planes cargados -->
      <div v-if="planes.length === 0" class="empty-state">
        <i class="fa-solid fa-clipboard-list fa-2x"></i>
        <span>No hay planes cargados</span>
      </div>

      <!-- Una tarjeta por cada plan que vino del BFF -->
      <PlanCard v-for="p in planes" :key="p.id" :plan="p" />
    </div>

    <div class="bottom-actions">
      <router-link class="pill-btn outline" :to="{ name: 'plan-eliminar' }">Eliminar planes</router-link>
      <router-link class="pill-btn outline" :to="{ name: 'plan-editar'   }">Editar planes</router-link>
      <router-link class="pill-btn"         :to="{ name: 'plan-crear'    }">Crear planes</router-link>
    </div>
  </div>
</template>

<style scoped>

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: 32px; 
  max-width: 1400px; 
  margin: 0 auto 48px;
}

</style>
