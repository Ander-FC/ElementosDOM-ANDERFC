let titulo = document.getElementById("titulo");
let formulario = document.getElementById("formulario-grupo");
let nombreInput = document.getElementById("nombre-grupo");
let estiloSelect = document.getElementById("estilo-grupo");
let mensaje = document.getElementById("mensaje");
let contador = document.getElementById("contador");
let listaGrupos = document.getElementById("lista-grupos");
let btnResaltar = document.getElementById("btn-resaltar");
let btnLimpiar = document.getElementById("btn-limpiar");

function anadirGrupo(nombre, estilo) {
  let li = document.createElement("li");
  li.textContent = nombre + " (" + estilo + ")";
  listaGrupos.appendChild(li);
}

anadirGrupo("Kortatu", "Punk");
anadirGrupo("Zea Mays", "Rock");
anadirGrupo("Esne Beltza", "Folk");
contador.textContent = "Total de grupos: 3";

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  let nombre = nombreInput.value.trim();
  let estilo = estiloSelect.value;

  if (nombre === "") {
    mensaje.textContent = "Debes escribir un nombre de grupo";
    mensaje.style.color = "red";
  } else {
    anadirGrupo(nombre, estilo);
    nombreInput.value = "";
    contador.textContent = "Total de grupos: " + listaGrupos.children.length;
    mensaje.textContent = "Grupo añadido correctamente";
    mensaje.style.color = "green";
  }
});

btnResaltar.addEventListener("click", function () {
  if (titulo.className === "destacado") {
    titulo.className = "";
  } else {
    titulo.className = "destacado";
  }
});

btnLimpiar.addEventListener("click", function () {
  listaGrupos.innerHTML = "";
  contador.textContent = "Total de grupos: 0";
  mensaje.textContent = "";
});
