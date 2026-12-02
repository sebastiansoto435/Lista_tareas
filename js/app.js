// Elementos del documento
const formulario = document.querySelector("#formulario-tarea");
const entradaTarea = document.querySelector("#entrada-tarea");
const mensajeError = document.querySelector("#mensaje-error");
const listaTareas = document.querySelector("#lista-tareas");
const mensajeVacio = document.querySelector("#mensaje-vacio");

const totalTareas = document.querySelector("#total-tareas");
const tareasCompletadas = document.querySelector("#tareas-completadas");
const tareasPendientes = document.querySelector("#tareas-pendientes");
const barraProgreso = document.querySelector("#barra-progreso");
const progresoRelleno = document.querySelector("#progreso-relleno");
const textoProgreso = document.querySelector("#texto-progreso");

// utilizo un identificador para identificar cada tarea sin necesidad de su texto
let siguienteId = 1;


