<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';
import { api } from '../api.js';
                     // Pantalla de login =  email y contraseña
const router = useRouter();

// Los dos campos del formulario.
const form = ref({ email: '', password: '' });

// entrar() manda el email y contraseña al BFF. Si son correctos, nos lleva al panel.
async function entrar() {
  try {
    await api.login(form.value);      // el BFF guarda la cookie automáticamente
    router.push({ name: 'panel' });   // si salió bien, vamos al panel de inicio
  } catch (e) { alert(e.message); }   // si la contraseña está mal o falla se manda un aviso
}
</script>

<template>
  <main class="login">
    <div class="login-card">
      <h1 class="login-title">New <span>Start</span> Gym</h1>

      <!-- @submit.prevent evita que la página se recargue y llama a entrar() -->
      <form @submit.prevent="entrar">
        <div class="form-field"><input type="email"    v-model="form.email"    placeholder="Email" required></div>
        <div class="form-field"><input type="password" v-model="form.password" placeholder="Password" required></div>
        <button class="pill-btn login-btn" type="submit">Iniciar sesión</button>
      </form>
    </div>
  </main>
</template>



<style scoped> /* el Scoped nos permite que las ediciones queden unicamente en cada clase de cada pantalla que tenemos
y no afecte al los demas archivos */
.login {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
}

.login-card {
  background: var(--bg-card);
  border-radius: var(--radius);
  padding: 48px 52px;
  width: 380px;
  max-width: 90%;
}

.login-title {
  text-align: center;
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 36px;
}

.login-title span {
  color: var(--accent);
}

.form-field {
  margin-bottom: 24px;
  border-bottom: 1.5px solid rgba(255,255,255,.15);
}

.form-field:focus-within {
  border-bottom-color: var(--accent);
}

.form-field input {
  width: 100%;
  background: transparent;
  border: none;
  color: var(--text-dim);
  font-size: 15px;
  outline: none;
  padding: 8px 0;
  font-family: inherit;
}

.form-field input::placeholder {
  color: rgba(255,255,255,.3);
}

.form-field input:focus {
  color: var(--text);
}

.login-btn {
  width: 100%;
  justify-content: center;
  margin-top: 12px;
}
</style>
