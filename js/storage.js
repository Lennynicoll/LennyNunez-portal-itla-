/*
 * Capa de persistencia sobre localStorage.
 * Cada estudiante: { id, matricula, nombre, apellido, correo, carrera, creado }
 */
Portal.Storage = (() => {
  const CLAVE = 'portal-itla-estudiantes';

  function todos() {
    try {
      return JSON.parse(localStorage.getItem(CLAVE)) || [];
    } catch (error) {
      return [];
    }
  }

  function guardarTodos(lista) {
    localStorage.setItem(CLAVE, JSON.stringify(lista));
  }

  function siguienteId(lista) {
    return lista.reduce((mayor, est) => Math.max(mayor, est.id), 0) + 1;
  }

  function buscarPorMatricula(matricula) {
    return todos().find(est => est.matricula === matricula) || null;
  }

  function crear(datos) {
    const lista = todos();
    const estudiante = {
      id: siguienteId(lista),
      ...datos,
      creado: new Date().toISOString()
    };
    lista.push(estudiante);
    guardarTodos(lista);
    return estudiante;
  }

  function obtener(id) {
    return todos().find(est => est.id === id) || null;
  }

  function actualizar(id, datos) {
    const lista = todos();
    const indice = lista.findIndex(est => est.id === id);
    if (indice === -1) return null;
    lista[indice] = { ...lista[indice], ...datos, modificado: new Date().toISOString() };
    guardarTodos(lista);
    return lista[indice];
  }

  function eliminar(id) {
    const lista = todos();
    const restantes = lista.filter(est => est.id !== id);
    if (restantes.length === lista.length) return false;
    guardarTodos(restantes);
    return true;
  }

  return { todos, buscarPorMatricula, crear, obtener, actualizar, eliminar };
})();
