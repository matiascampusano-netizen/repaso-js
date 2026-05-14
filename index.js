// ================================================================
//  CineLog — Archivo base para el webinar
//  Sprints 5, 6 y 7 marcados con comentarios ▼
// ================================================================

// ────────────────────────────────────────────────────────────────
//  SPRINT 5 ▼  Variables, funciones y arrays
// ────────────────────────────────────────────────────────────────

// 📌 Datos iniciales — agrega al menos 5 películas con este formato:
//    { titulo, genero, año, puntuacion }
const peliculas = [
  { titulo: "Dune: Parte I", genero: "sci-fi", año: 2021, puntuacion: 8.0 },
  { titulo: "Parasite", genero: "thriller", año: 2019, puntuacion: 8.6 },
  {
    titulo: "Everything Everywhere All at Once",
    genero: "sci-fi",
    año: 2022,
    puntuacion: 8.1,
  },
  { titulo: "The Batman", genero: "acción", año: 2022, puntuacion: 7.8 },
  { titulo: "Oppenheimer", genero: "drama", año: 2023, puntuacion: 8.9 },
];

// ─── FUNCIÓN 1 ─────────────────────────────────────────────────
// filtrarPorGenero(genero)
//   Recibe un string con el género a buscar.
//   Retorna un array con solo las películas que coincidan.
//
// TODO: implementa esta función
function filtrarPorGenero(genero) {
  // Pista: usa Array.filter y compara p.genero con el parámetro.
  // Pista 2: usa .toLowerCase() en ambos lados para que no sea case-sensitive.
}

// ─── FUNCIÓN 2 ─────────────────────────────────────────────────
// ordenarPorPuntuacion()
//   No recibe parámetros.
//   Retorna una COPIA del array ordenada de mayor a menor puntuacion.
//   ⚠️  No mutes el array original: usa [...peliculas] o .slice()
//
// TODO: implementa esta función
function ordenarPorPuntuacion() {
  // Pista: usa Array.sort con (a, b) => b.puntuacion - a.puntuacion
}

// ─── BONUS Sprint 5 ────────────────────────────────────────────
// filtrarPorAño(min, max)
//   Retorna las películas cuyo año esté entre min y max (inclusive).
//
// TODO (bonus): implementa esta función
function filtrarPorAño(min, max) {
  // Pista: p.año >= min && p.año <= max
}

// ────────────────────────────────────────────────────────────────
//  SPRINT 6 ▼  Manipulación del DOM
// ────────────────────────────────────────────────────────────────

// Referencia al contenedor de la lista
const listaEl = document.getElementById("lista");
const sinResultadosEl = document.getElementById("sin-resultados");
const contadorEl = document.getElementById("contador");

// Template de tarjeta  ← clonaremos este nodo en lugar de usar innerHTML
const tplTarjeta = document.getElementById("tpl-tarjeta");

// ─── FUNCIÓN 3 ─────────────────────────────────────────────────
// renderLista(arr)
//   Recibe un array de películas.
//   Limpia #lista e inserta una tarjeta por película usando el template.
//
//   Cómo clonar un template:
//     const clone = tplTarjeta.content.cloneNode(true);
//     clone.querySelector(".tarjeta__titulo").textContent = p.titulo;
//     listaEl.appendChild(clone);
//
// TODO: implementa esta función
function renderLista(arr) {
  // 1. Limpia el contenedor
  listaEl.innerHTML = "";

  // 2. Muestra u oculta el mensaje de "sin resultados"
  //    Pista: toggle la clase "hidden" según arr.length

  // 3. Actualiza el contador
  //    contadorEl.textContent = `${arr.length} película(s)`;

  // 4. Por cada película en arr:
  //    - Clona el template
  //    - Rellena sus campos con los datos de la película
  //    - Agrega data-id con el índice (para Sprint 7)
  //    - Inserta el clon en listaEl
  arr.forEach((p, i) => {
    const clone = tplTarjeta.content.cloneNode(true);

    // TODO: rellena el resto de los campos del template
    clone.querySelector(".tarjeta__titulo").textContent = p.titulo;

    // Guarda el índice en el artículo para el Sprint 7
    clone.querySelector(".tarjeta").dataset.id = i;

    listaEl.appendChild(clone);
  });
}

// ─── EVENTO: filtrar en tiempo real ────────────────────────────
const filtroEl = document.getElementById("filtro-genero");

filtroEl.addEventListener("input", () => {
  const termino = filtroEl.value.trim();
  // TODO: si termino está vacío muestra todas, si no filtra por género
});

// ─── EVENTO: ordenar al hacer clic ─────────────────────────────
const btnOrdenar = document.getElementById("btn-ordenar");

btnOrdenar.addEventListener("click", () => {
  // TODO: llama ordenarPorPuntuacion() y luego renderLista()
});

// ────────────────────────────────────────────────────────────────
//  SPRINT 7 ▼  Manejo de objetos y eventos
// ────────────────────────────────────────────────────────────────

const detalleEl = document.getElementById("detalle");
const btnCerrarEl = document.getElementById("btn-cerrar-detalle");
const tplDetalle = document.getElementById("tpl-detalle");

// ─── FUNCIÓN 4 ─────────────────────────────────────────────────
// mostrarDetalle(pelicula)
//   Recibe un objeto película.
//   Clona #tpl-detalle, rellena los campos y los inserta en #detalle.
//   Quita la clase "hidden" del panel para que sea visible.
//
// TODO: implementa esta función
function mostrarDetalle(pelicula) {
  // 1. Limpia el contenido previo del panel
  //    Pista: detalleEl.innerHTML = ""; pero conserva el botón cerrar
  //    Mejor pista: guarda una referencia al botón antes de limpiar
  // 2. Clona el template de detalle
  // 3. Rellena los campos del clon con los datos de pelicula
  // 4. Agrega el clon al panel
  // 5. Muestra el panel (quita la clase "hidden")
}

// ─── FUNCIÓN 5 ─────────────────────────────────────────────────
// cerrarDetalle()
//   Oculta el panel de detalle.
//
// TODO: implementa esta función
function cerrarDetalle() {
  // Pista: agrega la clase "hidden" a detalleEl
}

// ─── EVENTO: clic delegado sobre la lista ──────────────────────
// Usamos delegación: escuchamos el clic en el contenedor #lista
// y leemos dataset.id del elemento clicado para saber cuál película mostrar.
listaEl.addEventListener("click", (e) => {
  // Sube por el DOM hasta encontrar un elemento con data-id
  const tarjeta = e.target.closest("[data-id]");
  if (!tarjeta) return;

  const id = tarjeta.dataset.id;
  // TODO: llama mostrarDetalle con la película correspondiente
  // Pista: peliculas[id]
});

// ─── EVENTO: cerrar panel con el botón ✕ ───────────────────────
btnCerrarEl.addEventListener("click", cerrarDetalle);

// ─── BONUS: cerrar panel con tecla Escape ──────────────────────
window.addEventListener("keydown", (e) => {
  // TODO: si e.key === "Escape" llama cerrarDetalle()
});

// ────────────────────────────────────────────────────────────────
//  INICIO  ▼  Renderiza la lista al cargar la página
// ────────────────────────────────────────────────────────────────
renderLista(peliculas);
