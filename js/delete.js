/*
 * DELETE: eliminación de estudiantes con confirmación previa.
 */
Portal.alIniciar(() => {
  const cuerpo = Portal.$('#tabla-cuerpo');
  const dialogo = Portal.$('#dialogo-eliminar');
  let idPendiente = null;

  cuerpo.addEventListener('click', evento => {
    const boton = evento.target.closest('[data-accion="eliminar"]');
    if (!boton) return;

    const estudiante = Portal.Storage.obtener(Number(boton.dataset.id));
    if (!estudiante) return;

    idPendiente = estudiante.id;
    Portal.$('#texto-eliminar').textContent =
      `¿Desea eliminar a ${estudiante.nombre} ${estudiante.apellido} (${estudiante.matricula})? Esta acción no se puede deshacer.`;
    dialogo.showModal();
  });

  dialogo.addEventListener('close', () => {
    if (dialogo.returnValue !== 'confirmar' || idPendiente === null) {
      idPendiente = null;
      return;
    }

    Portal.Storage.eliminar(idPendiente);
    // Si se estaba editando el registro eliminado, se limpia el formulario.
    if (Portal.Formulario.idEnEdicion() === idPendiente) {
      Portal.Formulario.limpiar();
    }
    idPendiente = null;
    Portal.mostrarMensaje('Estudiante eliminado correctamente.');
    document.dispatchEvent(new CustomEvent('estudiantes:cambio'));
  });
});
