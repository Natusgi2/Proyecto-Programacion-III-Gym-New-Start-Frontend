<script setup>
// Flecha de "volver". Cada pantalla le dice a dónde tiene que llevar.
defineProps({
  to:    { type: [String, Object], required: true },  // a qué pantalla vuelve al tocarla
  fixed: { type: Boolean, default: false },           // si va clavada arriba a la izquierda (páginas sin barra)
});
</script>

<template>
  <!-- router-link es como un <a>, pero para movernos entre pantallas sin recargar la página -->
  <router-link :to="to" class="back-btn" :class="{ 'back-btn-fixed': fixed }">
    <i class="fa-solid fa-arrow-left"></i>
  </router-link>
</template>
