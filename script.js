// Persistencia
const clave = "tareas:v1"
// Clave utilizada para guardar y recuperar las tareas desde localStorage.
// Todo el estado de la aplicación se almacena bajo esta clave.

function leer() {
    try {
        return JSON.parse(localStorage.getItem(clave)) ?? [];
    } catch {
        return [];
    }
}

function escribir(tareas) {
    localStorage.setItem(clave, JSON.stringify(tareas));
}

// ----------------------- Estado -----------------------
let tareas = leer();

let filtro = "todas";

function agregarTarea(texto) {
    tareas.push({
        id: Date.now(),
        texto,
        hecha: false,
        creada: Date.now()
    });
}

function porFiltro(t) {
    if (filtro === "pendientes") return !t.hecha;
    if (filtro === "completadas") return t.hecha;
    return true;
}

document
    .querySelectorAll('.filters button[data-filtro]')
    .forEach(btn => {
        btn.addEventListener('click', () => {
            document
                .querySelectorAll('.filters button')
                .forEach(b => b.setAttribute('aria-pressed', 'false'));

            btn.setAttribute('aria-pressed', 'true');
            filtro = btn.dataset.filtro;
            render();
        });
    });

// ----------------------- Eventos del formulario -----------------------
const $entrada = document.getElementById("entrada");
const $formulario = document.getElementById("formulario");

const $lista = document.getElementById('lista');

const $vacio = document.getElementById("vacio");

function render() {
    $lista.innerHTML = "";

    const visibles = tareas.filter(porFiltro);

    if (visibles.length === 0) {
        $vacio.hidden = false
    } else {
        $vacio.hidden = true;
    }

    tareas
        .filter(porFiltro)
        .forEach(t => agregarItems(t));

    contar();
    escribir(tareas); // <-- guarda siempre el estado actualizado
}

function agregarItems(t) {
    // Se crea un item
    const li = document.createElement('li');
    li.className = 'item';

    // Se crea el botón de estado
    const check = document.createElement("button");
    check.textContent = t.hecha ? "✓" : "";
    check.className = "check";
    check.dataset.checked = t.hecha ? 'true' : 'false';

    check.addEventListener("click", () => {
        t.hecha = !t.hecha;
        render();
    });

    // Texto de la tarea
    const texto = document.createElement('div');
    texto.className = "texto" + (t.hecha ? " completada" : "");
    texto.textContent = t.texto;

    // Se da la posibilidad de Editar el texto de la tarea
    texto.title = "Doble click para editar";
    texto.addEventListener("dblclick", () => editarTexto(t, texto));

    // Se crea el contenedor del botón eliminar
    const acciones = document.createElement("div");
    acciones.className = 'acciones';

    const btnEliminar = document.createElement("button");
    btnEliminar.className = "icono eliminar";
    btnEliminar.textContent = "🗑";

    btnEliminar.addEventListener("click", () => {
        tareas = tareas.filter(x => x.id !== t.id);
        render();
    });

    // Se integra el boton eliminar al contenedor
    acciones.appendChild(btnEliminar);

    // Se integran los componentes 
    li.append(check, texto, acciones);
    $lista.appendChild(li);
}

function editarTexto(t, nodoTexto) {
    const input = document.createElement('input');
    input.type = 'text';
    input.value = t.texto;
    input.style.width = '100%';

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') confirmar();
        if (e.key === 'Escape') cancelar();
    });

    input.addEventListener('blur', confirmar);

    nodoTexto.replaceWith(input);
    input.focus();

    function confirmar() {
        const valor = input.value.trim();
        t.texto = valor || t.texto;
        render();
    }

    function cancelar() {
        render();
    }
}

$formulario.addEventListener('submit', (e) => {
    e.preventDefault(); // Evita recargar la página
    const texto = $entrada.value.trim();
    agregarTarea(texto);
    $entrada.value = '';
    render();
});

const $contador = document.getElementById("contador");
const $limpiarCompletadas = document.getElementById("limpiarCompletadas");

function contar() {
    const pendientes = tareas.filter(t => !t.hecha).length;
    $contador.textContent = `${pendientes} ${pendientes === 1 ? 'pendiente' : 'pendientes'}`;
}

$limpiarCompletadas.addEventListener('click', () => {
    if (!tareas.some(t => t.hecha)) return;
    tareas = tareas.filter(t => !t.hecha);
    render();
});

render();