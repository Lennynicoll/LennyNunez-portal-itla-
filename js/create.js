/*
 * CREATE: formulario de registro con validación de datos.
 */
Portal.validar = function validar(datos, idActual = null) {
  const errores = {};
  const soloLetras = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ' -]{2,40}$/;

  if (!/^\d{4}-\d{4}$/.test(datos.matricula)) {
    errores.matricula = 'Use el formato AAAA-NNNN (ej. 2025-1878).';
  } else {
    const existente = Portal.Storage.buscarPorMatricula(datos.matricula);
    if (existente && existente.id !== idActual) {
      errores.matricula = 'Ya existe un estudiante con esa matrícula.';
    }
  }
  if (!soloLetras.test(datos.nombre)) {
    errores.nombre = 'Ingrese un nombre válido (2 a 40 letras).';
  }
  if (!soloLetras.test(datos.apellido)) {
    errores.apellido = 'Ingrese un apellido válido (2 a 40 letras).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(datos.correo)) {
    errores.correo = 'Ingrese un correo electrónico válido.';
  }
  if (!Portal.carreras.includes(datos.carrera)) {
    errores.carrera = 'Seleccione una carrera.';
  }
  return errores;
};

Portal.Formulario = (() => {
  const campos = ['matricula', 'nombre', 'apellido', 'correo', 'carrera'];

  function leer() {
    const datos = {};
    campos.forEach(campo => {
      datos[campo] = Portal.$(`#est-${campo}`).value.trim();
    });
    return datos;
  }

  function mostrarErrores(errores) {
    campos.forEach(campo => {
      const caja = Portal.$(`[data-error="${campo}"]`);
      const contenedor = Portal.$(`#est-${campo}`).closest('.campo');
      caja.textContent = errores[campo] || '';
      contenedor.classList.toggle('con-error', Boolean(errores[campo]));
    });
  }

  function limpiar() {
    Portal.$('#form-estudiante').reset();
    mostrarErrores({});
  }

  return { leer, mostrarErrores, limpiar };
})();

Portal.alIniciar(() => {
  const formulario = Portal.$('#form-estudiante');
  const selectCarrera = Portal.$('#est-carrera');

  Portal.carreras.forEach(carrera => selectCarrera.add(new Option(carrera, carrera)));

  formulario.addEventListener('submit', evento => {
    evento.preventDefault();
    const datos = Portal.Formulario.leer();
    const errores = Portal.validar(datos);
    Portal.Formulario.mostrarErrores(errores);
    if (Object.keys(errores).length > 0) {
      Portal.mostrarMensaje('Revise los campos marcados.', 'error');
      return;
    }

    Portal.Storage.crear(datos);
    Portal.Formulario.limpiar();
    Portal.mostrarMensaje('Estudiante registrado correctamente.');
    document.dispatchEvent(new CustomEvent('estudiantes:cambio'));
  });
});
