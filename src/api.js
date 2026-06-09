// api.js es la "ventanilla" del front: cada vez que una pantalla necesita datos,
// hace el pedido por acá y esta ventanilla se lo lleva al BFF.
// Las direcciones empiezan con /api porque Vite reenvía todo lo que sea /api hacia el BFF.

// request() es el cadete: arma el pedido, lo manda y trae la respuesta.
//   url  = a dónde va el pedido
//   opts = los detalles (el método GET/POST/etc. y los datos a enviar)
async function request(url, opts = {}) {
  // Mandamos el pedido por internet y esperamos a que el BFF conteste.
  const res = await fetch(url, {
    headers: { 'Content-Type': 'application/json' },          // avisamos que hablamos en formato JSON
    ...opts,                                                  // sumamos lo que nos pasaron (método, etc.)
    body: opts.body ? JSON.stringify(opts.body) : undefined,  // si hay datos para enviar, los pasamos a texto
  });

  // Si el BFF dice "no estás logueado" (401), mandamos al login automáticamente.
  if (res.status === 401) {
    window.location.href = '/login';
    return;
  }

  // Si el BFF contestó con otro error (la respuesta no vino "ok")...
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));           // tratamos de leer el mensaje , si no hay, queda vacío
    throw new Error(data.error || data.mensaje || `Error ${res.status}`);  // se corta y manda un aviso
  }

  // Si salió bien el 204 significa listo, sin nada para devolver, si no, devolvemos la respuesta como objeto.
  return res.status === 204 ? null : res.json();
}




// Lista de pedidos que el front sabe hacer, separados por tema.
export const api = {
  // ----- LOGIN (autenticación) -----
  login:  (body) => request('/api/administradores/login',
      { method: 'POST', body }),  // iniciar sesión (manda email + password)
  
  logout:()=> request('/api/administradores/logout', 
    { method: 'POST' 

    }), // cerrar sesión (borra la cookie)



  // ------------------------------------------- PLANES ---------------------------------------------------------------

  getPlanes:() => request('/api/planes'),// traer todos los planes

  createPlan:(body) => request('/api/planes', // crear un plan nuevo
    { method: 'POST',   body }),  

  updatePlan:(id, body) => request(`/api/planes/${id}`,   // editar un plan por su id
    { method: 'PUT',    body }),  

  deletePlan:(id)  => request(`/api/planes/${id}`,   // borrar un plan por su id
    { method: 'DELETE' }),       


  // -------------------------------------------- SOCIOS -----------------------------------------------------------------

  getSocios:()=> request('/api/socios'), // traer todos los socios

  createSocio:(body)=> request('/api/socios',  // registrar un socio   
    { method: 'POST',   body }),  

  deleteSocio:(id) => request(`/api/socios/${id}`,  // dar de baja (borrar) un socio     
    { method: 'DELETE' }),        

  setSocioPlanes:(id, PlanIds)=> request(`/api/socios/${id}/planes`,  // cambiar los planes de un socio
    { method: 'PUT', body: { PlanIds } }),    

  setSocioEstado:(id, EstadoCuota) => request(`/api/socios/${id}/estado`,  // cambiar el estado de su cuota
    { method: 'PUT', body: { EstadoCuota } }),
};
