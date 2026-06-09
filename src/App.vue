<script setup>
// App.vue es el molde que envuelve a toda la app:
// arriba el logo fijo y, justo debajo, la pantalla que el usuario esté viendo.
import TopLogo from './components/TopLogo.vue';   // el logo del gimnasio (queda siempre arriba a la izquierda)
</script>

<template>
  <TopLogo />
  <!-- router-view es el "hueco" donde el router va dibujando cada vista (Panel, Planes, Socios...) -->
  <router-view />
</template>
