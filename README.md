# Portal ITLA – Gestión de Estudiantes

Proyecto CRUD desarrollado para la asignatura **Programación III** (Tarea 3: Uso de Git y Git Flow).

Autor: Lenny Nicoll Nuñez Rosario – Matrícula 2025-1878

## Cómo ejecutarlo

No requiere instalación: abre `index.html` en el navegador. Los datos se guardan en el `localStorage` del navegador.

## Estructura

```
index.html        Página principal
css/styles.css    Estilos
js/main.js        Núcleo (namespace Portal) y utilidades
js/storage.js     Persistencia en localStorage
js/create.js      Formulario y validación (Create)
js/read.js        Listado y búsqueda (Read)
js/update.js      Edición de estudiantes (Update)
js/delete.js      Eliminación con confirmación (Delete)
```

## Flujo de ramas (Git Flow)

| Rama | Propósito |
|------|-----------|
| `main` | Código estable, listo para producción |
| `qa` | Verificación de calidad antes de pasar a `main` |
| `dev` | Integración del desarrollo |
| `feature/*` | Una funcionalidad por rama; cada una pasa por `dev` → `qa` → `main` mediante Pull Requests |

## Funcionalidades

- Estructura base del portal (HTML, estilos y núcleo JS).
- **Crear** estudiantes con validación de matrícula (única, formato AAAA-NNNN), nombre, apellido, correo y carrera.
- **Listar** estudiantes en una tabla con contador y búsqueda en tiempo real (ignora tildes y mayúsculas).
- **Editar** estudiantes: el formulario cambia a modo "Actualizar" y mantiene la validación (la matrícula sigue siendo única).
- **Eliminar** estudiantes con un cuadro de confirmación.
