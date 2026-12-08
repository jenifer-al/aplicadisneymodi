// =====================
// VARIABLES GLOBALES
// =====================
let personajes = [];
let indiceActual = 0;
let modoGrid = true;
let vistaActiva = null;

// =====================
// ELEMENTOS DEL DOM
// =====================
const nav = document.getElementById("nav-personajes");
const galeria = document.getElementById("galeria");

const dialog = document.getElementById("dialog");
const tituloGaleria = document.getElementById("titulo-galeria");
const contenedorGaleria = document.getElementById("contenedor-galeria");
const contenedorLista = document.getElementById("contenedor-lista");

const imgDetalle = document.getElementById("detalle-imagen");
const nombreDetalle = document.getElementById("detalle-nombre");
const peliculasDetalle = document.getElementById("detalle-peliculas");
const seriesDetalle = document.getElementById("detalle-series");
const juegosDetalle = document.getElementById("detalle-juegos");

const btnAnterior = document.getElementById("anterior");
const btnSiguiente = document.getElementById("siguiente");
const btnCerrar = document.getElementById("cerrar-dialog");

const btnTema = document.getElementById("tema");
const btnDatos = document.getElementById("datos");

// =====================
// RENDER BOTONES NAV
// =====================
function renderPersonajes() {

    if (!nav) return;

    nav.innerHTML = "";

    personajes.forEach(personaje => {

        const btn = document.createElement("button");

        if (modoGrid) {

            btn.className =
                "w-full min-w-0 px-2.5 py-1.5 sm:py-2 text-xs sm:text-sm xl:text-base border rounded-md truncate overflow-hidden text-ellipsis whitespace-nowrap hover:bg-blue-600 hover:text-white transition text-center";

        } else {

            btn.className =
                "w-full min-w-0 px-2.5 py-1.5 sm:py-2 text-xs sm:text-sm xl:text-base font-bold text-white bg-blue-700 rounded-md text-center truncate overflow-hidden text-ellipsis whitespace-nowrap hover:bg-blue-500 transition";

        }

        btn.style.border = "3px solid transparent";

        btn.style.background = `
        linear-gradient(#061e57, #0553a6) padding-box,
        linear-gradient(90deg, #00c6ff, #00ffb3, #0072ff) border-box
        `;

        btn.textContent = personaje.name;

        btn.addEventListener("click", () => abrirDialog(personaje));

        nav.appendChild(btn);

    });

}

// =====================
// RENDER GALERÍA
// =====================
function renderGaleria() {

    if (!galeria) return;

    galeria.innerHTML = "";

    personajes.forEach((personaje) => {

        const tarjeta = document.createElement("div");
        tarjeta.className =
            "bg-white rounded-xl shadow-xl overflow-hidden cursor-pointer hover:scale-105 hover:shadow-2xl duration-300 border-[3px] sm:border-4 border-white";
       
        tarjeta.innerHTML = `
            <img
                src="${personaje.imageUrl}"
                alt="${personaje.name}"
                class="w-full h-48 min-[360px]:h-56 xl:h-64 object-cover"
                onerror="this.onerror=null; this.src='imagenes/disney.png';">

            <h3 class="text-center text-black font-bold text-sm sm:text-base xl:text-lg p-2 sm:p-3 truncate">
                ${personaje.name}
            </h3>
        `;

        tarjeta.addEventListener("click", () => abrirDialog(personaje));

        galeria.appendChild(tarjeta);

    });

}

function renderLista() {

    if (!contenedorLista) return;

    contenedorLista.innerHTML = "";

    personajes.forEach(personaje => {

        const fila = document.createElement("div");

        fila.className =
            "border-b border-white/40 p-2.5 sm:p-3.5 cursor-pointer hover:bg-blue-700 rounded transition";

        fila.innerHTML = `
            <h3 class="font-bold text-base sm:text-lg xl:text-xl break-words">${personaje.name}</h3>
        `;

        fila.addEventListener("click", () => abrirDialog(personaje));

        contenedorLista.appendChild(fila);

    });

}

// =====================
// DIALOG
// =====================
function abrirDialog(personaje) {

    if (!dialog) return;

    imgDetalle.src = personaje.imageUrl;
    imgDetalle.alt = personaje.name;

    nombreDetalle.textContent = personaje.name;

    peliculasDetalle.textContent =
        personaje.films?.join(", ") || "N/A";

    seriesDetalle.textContent =
        personaje.tvShows?.join(", ") || "N/A";

    juegosDetalle.textContent =
        personaje.videoGames?.join(", ") || "N/A";

    dialog.showModal();

}

btnCerrar?.addEventListener("click", () => {
    dialog.close();
});

// =====================
// API DISNEY
// =====================
async function cargarPersonajes() {

    try {

        const host = "api." + "disneyapi.dev";
        const ruta = "/character?page=" + (indiceActual + 1);
        const respuesta = await fetch("https://" + host + ruta);

        if (!respuesta.ok) {
            throw new Error("Error al cargar la API");
        }

        const datos = await respuesta.json();

        personajes = datos.data
            .filter(personaje =>
                personaje.imageUrl &&
                personaje.imageUrl.trim() !== "" &&
                (
                    personaje.films.length > 0 ||
                    personaje.tvShows.length > 0
                )
            )
            .slice(0, 16);

        // PRIMERO NAV
        renderPersonajes();

        // DESPUÉS VISTAS
        renderGaleria();
        renderLista();

    } catch (error) {
        console.error(error);
    }
}

// =====================
// PAGINACIÓN
// =====================
function initPaginacion() {

    btnAnterior?.addEventListener("click", () => {

        if (indiceActual > 0) {

            indiceActual--;
            cargarPersonajes();

        }

    });

    btnSiguiente?.addEventListener("click", () => {

        indiceActual++;
        cargarPersonajes();

    });

    [btnAnterior, btnSiguiente].forEach(btn => {

        if (!btn) return;

        btn.style.border = "3px solid transparent";

        btn.style.background = `
            linear-gradient(#061e57,#0553a6) padding-box,
            linear-gradient(90deg,#00c6ff,#00ffb3,#0072ff) border-box
        `;

        btn.style.borderRadius = "1rem";
        btn.style.color = "white";
        btn.style.fontWeight = "bold";

    });

}

// =====================
// TEMA
// =====================
function aplicarTema() {

    const html = document.documentElement;

    const tema = localStorage.getItem("tema");

    if (tema === "dark") {

        html.classList.add("dark");

    } else {

        html.classList.remove("dark");

    }

}

function cambiarTema() {

    const html = document.documentElement;

    const oscuro = html.classList.toggle("dark");

    localStorage.setItem(
        "tema",
        oscuro ? "dark" : "light"
    );

}

// =====================
// VISTA
// =====================
function aplicarVista() {

    nav.style.display = "grid";

    contenedorGaleria.style.border = "6px solid transparent";

    contenedorGaleria.style.background = `
        linear-gradient(#061e57,#0553a6) padding-box,
        linear-gradient(90deg, #00c6ff, #00ffb3, #0072ff) border-box
    `;

    contenedorGaleria.style.borderRadius = "1rem";

    const vista = localStorage.getItem("vista") || "grid";

    if (vista === "grid") {
        contenedorGaleria.style.display = "block";
        contenedorLista.style.display = "none";
    } else {
        contenedorGaleria.style.display = "none";
        contenedorLista.style.display = "block";
    }
}

function cambiarVista() {

    const actual = localStorage.getItem("vista") || "grid";
    const nueva = actual === "grid" ? "lista" : "grid";

    localStorage.setItem("vista", nueva);

    aplicarVista();
}

// =====================
// INICIALIZACIÓN
// =====================
btnTema?.addEventListener("click", cambiarTema);
btnDatos?.addEventListener("click", cambiarVista);

aplicarTema();
aplicarVista();
initPaginacion();
cargarPersonajes();




