<script setup>
// Pantalla para editar planes: elegís una tarjeta, cambiás sus números y guardás.
import { ref, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { api } from '../api.js';
import BackButton from '../components/BackButton.vue';
import PlanCard   from '../components/PlanCard.vue';

const router = useRouter();
const planes = ref([]);     // todos los planes
const selecId  = ref(null);   // el id de la tarjeta elegida (null = ninguna)

// Al abrir la pantalla, traemos los planes para mostrarlos.
onMounted(async () => {
  try { planes.value = await api.getPlanes(); }
  catch (e) { alert(e.message); }
});

// guardar() revisa los datos y manda los cambios del plan elegido al BFF.
async function guardar() {
  if (!selecId.value) return alert('Seleccioná un plan');                 // sin selección no hay nada que guardar
  const p = planes.value.find(x => x.id === selecId.value);               // buscamos el plan elegido dentro de la lista
  if (p.diasPorSemana < 1 || p.diasPorSemana > 5) return alert('Días entre 1 y 5');  // si está fuera de 1 a 5, avisamos
  if (p.precio < 0)                               return alert('Precio inválido');   // si el precio es negativo, avisamos
  try {
    await api.updatePlan(p.id, p);     // pedido al BFF para guardar la edición
    router.push({ name: 'planes' });   // volvemos al listado ya actualizado
  } catch (e) { alert(e.message); }
}
</script>

<template>
  <div class="page">
    <BackButton :to="{ name: 'planes' }" />

    <div class="cards-grid">
      <div v-if="planes.length === 0" class="empty-state">
        <span>No hay planes para editar</span>
      </div>

      <!-- Cada tarjeta en modo 'edit'; al tocarla queda seleccionada (guardamos su id en selecId) -->
      <PlanCard v-for="p in planes" :key="p.id"
                :plan="p" modo="edit" :selected="selecId === p.id"
                @click="selecId = p.id" />
    </div>

    <div class="bottom-actions">
      <!-- Botón que dispara guardar() -->
      <button class="pill-btn" @click="guardar">Cargar edicion</button>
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
