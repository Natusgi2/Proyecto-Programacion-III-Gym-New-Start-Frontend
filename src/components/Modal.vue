<script setup>
// Ventana emergente (modal) reutilizable: lo que pongas adentro aparece en el centro.
// defineModel deja que la pantalla de afuera la abra o la cierre con v-model.
const open = defineModel();   // true = abierta, false = cerrada
</script>

<template>
  <!-- Solo se dibuja si open es true. Tocar el fondo oscuro (no la caja) la cierra. -->
  <div v-if="open" class="modal-overlay" @click.self="open = false">
    <div class="modal-box">
      <slot />   <!-- entra el contenido que le pase cada pantalla -->
    </div>
  </div>
</template>
