// Punto de arranque de la app: acá se enciende todo.
import { createApp } from 'vue';     // la función que crea la app de Vue
import App from './App.vue';         // el molde principal (logo y pantalla activa)
import router from './router.js';    // el mapa de rutas (qué vista mostrar en cada dirección)
import './global.css';               // los estilos que comparten todas las pantallas

// Creamos la app, le enchufamos el router y la pegamos dentro del <div id="app"> del index.html
createApp(App).use(router).mount('#app');
