
import { createRouter, createWebHistory } from 'vue-router';

export default createRouter({
  history: createWebHistory(),   // usa direcciones normales (sin el # en el medio)
  routes: [
    // Login (
    { path: '/login',
      name: 'login',
      component: () => import('./views/Login.vue')
    },

    // Pantalla de inicio - PANEL
    { path: '/',
      name: 'panel',
      component: () => import('./views/Panel.vue')
    },

    // Sección PLANES: ver listado, crear, editar y eliminar

    { path: '/planes',
      name: 'planes',         
      component: () => import('./views/Planes.vue') 
    },
    
    { path: '/planes/crear',
      name: 'plan-crear',
      component: () => import('./views/PlanCrear.vue') 
    },

    { path: '/planes/editar',
      name: 'plan-editar',
      component: () => import('./views/PlanEditar.vue') 
    },

    { path: '/planes/eliminar', 
      name: 'plan-eliminar',
      component: () => import('./views/PlanEliminar.vue')  
    },

    // SOCIOS: ver/buscar y registrar un nuevo socio

    { path: '/socios',
      name: 'socios',
      component: () => import('./views/Socios.vue')
    },

    { path: '/socios/registro',
      name: 'socio-registro',
      component: () => import('./views/SocioRegistro.vue')
    },
  ],

});

































// El router es el "mapa" de la app: decide qué vista mostrar según la dirección (URL).
// Cada vista se carga recién cuando entrás a ella (eso hace el () => import(...)),
// así la app abre más rápido la primera vez.