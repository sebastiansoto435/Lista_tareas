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

// Crea una tarea utilizando createElement, textContent y append.
function crearTarea(texto) {
  const elementoTarea = document.createElement("li");
  elementoTarea.classList.add("tarea");
  elementoTarea.dataset.id = String(siguienteId++);

  const textoTarea = document.createElement("span");
  textoTarea.classList.add("tarea__texto");
  textoTarea.textContent = texto;

  const acciones = document.createElement("div");
  acciones.classList.add("tarea__acciones");

  const botonCompletar = document.createElement("button");
  botonCompletar.type = "button";
  botonCompletar.classList.add("boton", "boton-completar");
  botonCompletar.dataset.accion = "completar";
  botonCompletar.textContent = "Completar";

  const botonEliminar = document.createElement("button");
  botonEliminar.type = "button";
  botonEliminar.classList.add("boton", "boton-eliminar");
  botonEliminar.dataset.accion = "eliminar";
  botonEliminar.textContent = "Eliminar";

  acciones.append(botonCompletar, botonEliminar);
  elementoTarea.append(textoTarea, acciones);
  listaTareas.append(elementoTarea);
}

