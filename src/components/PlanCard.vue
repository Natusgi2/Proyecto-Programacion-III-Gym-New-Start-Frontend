<script setup>
// Tarjeta de un plan. Sirve en 3 modos:
//   'view' = solo mirar, 'edit' = editar los números, 'pick' = elegirla.
defineProps({
  plan:     { type: Object,  required: true },   // los datos del plan a mostrar
  modo:     { type: String,  default: 'view' },  // en qué modo se dibuja
  selected: { type: Boolean, default: false },   // si está marcada como elegida
});

// fmt deja el número como precio en pesos (ej: 5000 -> $5.000,00)
const fmt = n => new Intl.NumberFormat('es-AR', { style: 'currency', currency: 'ARS' }).format(n);
</script>

<template>
  <div class="plan-card" :class="{ selectable: modo !== 'view', selected }">
    <div class="plan-card-name">{{ plan.nombre }}</div>

    <div class="plan-row">
      <span>Dias habilitados :</span>
      <!-- En modo editar es un campo escribible; v-model lo conecta con plan.diasPorSemana -->
      <input v-if="modo === 'edit'" class="inp-dias" type="number"
             v-model.number="plan.diasPorSemana" min="1" max="7" @click.stop>
      <span v-else class="val">&nbsp;{{ plan.diasPorSemana }}</span>
    </div>

    <div class="plan-row">
      <span>Precio :</span>
      <!-- Igual que arriba, pero para el precio (plan.precio) -->
      <input v-if="modo === 'edit'" class="inp-precio" type="number"
             v-model.number="plan.precio" min="0" @click.stop>
      <span v-else class="val">&nbsp;{{ fmt(plan.precio) }}</span>
    </div>
  </div>
</template>

<style scoped>
.plan-card {
  background: var(--bg-card);
  border-radius: var(--radius);
  padding: 32px 36px;
  transition: background .2s;
}

.plan-card.selectable{ 
  cursor: pointer;
}

.plan-card.selectable:hover{
background: #353535;
}

.plan-card.selected {
  background: #3a3a3a;
  outline: 2px solid var(--accent);
  outline-offset: -2px;
}

.plan-card-name {
  text-align: center;
  font-size: 22px;
  font-weight: 600;
  margin-bottom: 24px;
}

.plan-row {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 0;
  font-size: 16px;
  color: var(--text-dim);
  border-bottom: 1px solid rgba(255,255,255,.07);
}

.plan-row:last-child {
  border-bottom: none;
}

.plan-row .val {
  color: var(--accent);
  font-weight: 600; 
}

.plan-row input {
  width: 120px;
  background: transparent;
  border: none;
  border-bottom: 1.5px solid rgba(245,197,24,.5);
  color: var(--accent); 
  font-size: 17px; 
  font-weight: 600;
  outline: none; 
  padding: 2px 4px; 
  font-family: inherit;
}

.plan-row input:focus { 
  border-bottom-color: var(--accent); 
  }

</style>
