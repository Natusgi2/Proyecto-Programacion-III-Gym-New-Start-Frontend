<script setup>
// Pantalla para eliminar un plan: elegís una tarjeta y confirmás el borrado.
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { api } from '../api.js';
import BackButton from '../components/BackButton.vue';
import PlanCard   from '../components/PlanCard.vue';

const router = useRouter();
const planes = ref([]);     // todos los planes
const selecId  = ref(null);   // id de la tarjeta elegida

// Al abrir la pantalla, traemos los planes.
onMounted(async () => {
  try { planes.value = await api.getPlanes(); }
  catch (e) { alert(e.message); }
});

// eliminar() pide confirmación y, si decís que sí, borra el plan en el BFF.
async function eliminar() {
  if (!selecId.value) return alert('Seleccioná un plan');        // sin selección no hacemos nada
  const p = planes.value.find(x => x.id === selecId.value);      // buscamos el plan elegido
  if (!confirm(`¿Eliminar el plan "${p.nombre}"?`)) return;    // ventana Aceptar/Cancelar; si cancela, cortamos
  try {
    await api.deletePlan(selecId.value);   // pedido al BFF para borrar
    router.push({ name: 'planes' });     // volvemos al listado (ya sin ese plan)
  } catch (e) { alert(e.message); }
}
</script>

<template>
  <div class="page">
    <BackButton :to="{ name: 'planes' }" />

    <div class="cards-grid">
      <div v-if="planes.length === 0" class="empty-state">
        <span>No hay planes para eliminar</span>
      </div>

      <!-- Tarjetas en modo 'pick' (solo elegir); al tocarla queda seleccionada -->
      <PlanCard v-for="p in planes" :key="p.id"
                :plan="p" modo="pick" :selected="selecId === p.id"
                @click="selecId = p.id" />
    </div>

    <div class="bottom-actions">
      <!-- Botón rojo que dispara eliminar() -->
      <button class="pill-btn" style="background: var(--danger); color:#fff;"
              @click="eliminar">Eliminar plan</button>
    </div>
  </div>
</template>

<style scoped>

.cards-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(360px, 1fr));
  gap: 32px; max-width: 1400px; 
  margin: 0 auto 48px;
}

</style>
