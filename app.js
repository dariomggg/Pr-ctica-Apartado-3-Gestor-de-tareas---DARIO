const inputTarea = document.getElementById("tareaInput");
const botonagregar = document.getElementById("botonagregar");
const listaTareas = document.getElementById("listaTareas");

botonagregar.addEventListener("click", () => {
  agregarTarea();
});

function agregarTarea() {
  const texto = inputTarea.value.trim();

  if (texto === "") {
    return;
  }

  const tareaElemento = crearElementoTarea(texto);
  listaTareas.appendChild(tareaElemento);
  inputTarea.value = "";
}

function crearElementoTarea(texto) {
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = texto;

  const botoneliminar = document.createElement("button");
  botoneliminar.textContent = "❌";

  span.addEventListener("click", () => {
    marcarCompletada(li);
  });

  botoneliminar.addEventListener("click", () => {
    eliminarTarea(li);
  });

  li.appendChild(span);
  li.appendChild(botoneliminar);

  return li;
}

const marcarCompletada = function (tarea) {
  tarea.classList.toggle("completada");
};

function eliminarTarea(tarea) {
  tarea.remove();
}