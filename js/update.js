/*
 * UPDATE: edición de un estudiante existente desde el listado.
 */
Portal.alIniciar(() => {
  const cuerpo = Portal.$('#tabla-cuerpo');
  const botonCancelar = Portal.$('#btn-cancelar');

  cuerpo.addEventListener('click', evento => {
    const boton = evento.target.closest('[data-accion="editar"]');
    if (!boton) return;

    const estudiante = Portal.Storage.obtener(Number(boton.dataset.id));
    if (!estudiante) {
      Portal.mostrarMensaje('El estudiante ya no existe.', 'error');
      return;
    }
    Portal.Formulario.rellenar(estudiante);
    Portal.$('#seccion-formulario').scrollIntoView({ behavior: 'smooth', block: 'start' });
    Portal.$('#est-nombre').focus();
  });

  botonCancelar.addEventListener('click', () => {
    Portal.Formulario.limpiar();
    Portal.mostrarMensaje('Edición cancelada.');
  });
});
