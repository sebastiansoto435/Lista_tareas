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

// Actualiza contadores, porcentaje, barra
function actualizarProgreso() {
  const tareas = listaTareas.querySelectorAll(".tarea");
  const total = tareas.length;
  const completadas = listaTareas.querySelectorAll(".tarea.completada").length;
  const pendientes = total - completadas;
  const porcentaje = total === 0 ? 0 : Math.round((completadas / total) * 100);

  totalTareas.textContent = total;
  tareasCompletadas.textContent = completadas;
  tareasPendientes.textContent = pendientes;
  textoProgreso.textContent = `${porcentaje} % completado`;
  progresoRelleno.style.width = `${porcentaje}%`;
  barraProgreso.setAttribute("aria-valuenow", String(porcentaje));
  mensajeVacio.hidden = total !== 0;
}

// Agregar tarea
formulario.addEventListener("submit", (evento) => {
  evento.preventDefault();

  const texto = entradaTarea.value.trim();

  if (texto === "") {
    mensajeError.textContent = "Escribe una tarea antes de agregarla.";
    entradaTarea.focus();
    return;
  }

  crearTarea(texto);
  entradaTarea.value = "";
  mensajeError.textContent = "";
  actualizarProgreso();
  entradaTarea.focus();
});

// eventos
listaTareas.addEventListener("click", (evento) => {
  const boton = evento.target.closest("button[data-accion]");

  if (!boton || !listaTareas.contains(boton)) {
    return;
  }

  const tarea = boton.closest(".tarea");

  if (!tarea) {
    return;
  }

  const accion = boton.dataset.accion;

  if (accion === "eliminar") {
    tarea.remove();
  }

  actualizarProgreso();
});

// Estado inicial.
actualizarProgreso();

