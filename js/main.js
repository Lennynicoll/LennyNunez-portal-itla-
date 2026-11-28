/*
 * Núcleo del portal: espacio de nombres común (Portal), utilidades
 * y arranque ordenado de los módulos del CRUD.
 */
const Portal = (() => {
  const inicializadores = [];
  let temporizador;

  const carreras = [
    'Desarrollo de Software',
    'Redes de la Información',
    'Seguridad Informática',
    'Multimedia',
    'Mecatrónica',
    'Ciencia de Datos',
    'Inteligencia Artificial'
  ];

  const $ = (selector, raiz = document) => raiz.querySelector(selector);

  // Registra una función que se ejecuta cuando el DOM está listo.
  function alIniciar(fn) {
    inicializadores.push(fn);
  }

  // Muestra un mensaje temporal al usuario (tipo: 'ok' | 'error').
  function mostrarMensaje(texto, tipo = 'ok') {
    const caja = $('#mensaje');
    if (!caja) return;
    caja.textContent = texto;
    caja.className = `mensaje mensaje-${tipo}`;
    caja.hidden = false;
    clearTimeout(temporizador);
    temporizador = setTimeout(() => { caja.hidden = true; }, 3500);
  }

  // Escapa texto antes de insertarlo como HTML.
  function escapar(texto) {
    const nodo = document.createElement('div');
    nodo.textContent = texto;
    return nodo.innerHTML;
  }

  document.addEventListener('DOMContentLoaded', () => {
    inicializadores.forEach(fn => fn());
  });

  return { carreras, $, alIniciar, mostrarMensaje, escapar };
})();
