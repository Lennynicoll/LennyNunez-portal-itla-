/*
 * READ: listado de estudiantes con búsqueda en tiempo real.
 */
Portal.Listado = (() => {
  function normalizar(texto) {
    return texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
  }

  function filtrar(lista, termino) {
    const buscado = normalizar(termino.trim());
    if (!buscado) return lista;
    return lista.filter(est =>
      normalizar(`${est.matricula} ${est.nombre} ${est.apellido} ${est.carrera} ${est.correo}`)
        .includes(buscado)
    );
  }

  function filaHTML(est) {
    return `
      <tr data-id="${est.id}">
        <td>${Portal.escapar(est.matricula)}</td>
        <td>${Portal.escapar(est.nombre)} ${Portal.escapar(est.apellido)}</td>
        <td>${Portal.escapar(est.carrera)}</td>
        <td>${Portal.escapar(est.correo)}</td>
        <td class="acciones-fila">
          <button type="button" class="btn btn-secundario btn-pequeno" data-accion="editar" data-id="${est.id}">Editar</button>
          <button type="button" class="btn btn-peligro btn-pequeno" data-accion="eliminar" data-id="${est.id}">Eliminar</button>
        </td>
      </tr>`;
  }

  function dibujar() {
    const termino = Portal.$('#buscador').value;
    const todos = Portal.Storage.todos();
    const visibles = filtrar(todos, termino);

    Portal.$('#tabla-cuerpo').innerHTML = visibles.map(filaHTML).join('');
    Portal.$('#contador').textContent = todos.length;
    Portal.$('#sin-resultados').hidden = visibles.length > 0;
    Portal.$('#tabla-estudiantes').hidden = visibles.length === 0;
  }

  return { filtrar, dibujar };
})();

Portal.alIniciar(() => {
  Portal.$('#buscador').addEventListener('input', Portal.Listado.dibujar);
  document.addEventListener('estudiantes:cambio', Portal.Listado.dibujar);
  Portal.Listado.dibujar();
});
