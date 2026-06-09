<script setup>
// Panel de control. Desde acá se entra a cada sección.
// No hay lógica
</script>

<template>
  <main class="panel">
    <h1 class="panel-title">Seleccione accion a realizar</h1>

    <div class="panel-buttons">
      <button class="pill-btn" disabled>Registrar ingreso</button> <!-- En construccion -->
      <button class="pill-btn" disabled>Gestionar clases</button> <!-- En construccion -->
      <router-link class="pill-btn" :to="{ name: 'planes' }">Gestionar planes</router-link> <!-- BOTON GESTION PLANES LISTO-->
      <button class="pill-btn" disabled>Gestionar ejercicios</button> <!-- En construccion -->
      <router-link class="pill-btn" :to="{ name: 'socios' }">Gestionar socios</router-link> <!-- BOTON GESTION SOCIOS LISTO-->
    </div>
  </main>
</template>

<style scoped>
.panel { 
  padding: 110px 60px 60px;
  max-width: 480px; 
}

.panel-title {
  color: var(--text);
  font-size: 18px;
  font-weight: 500;
  margin-bottom: 32px;
}

.panel-buttons {
  display: flex;
  flex-direction: column;
  gap: 18px; 
  align-items: stretch;
}

.panel-buttons .pill-btn {
  justify-content: center;
  padding: 12px 24px;
  font-size: 15px;
}

</style>
