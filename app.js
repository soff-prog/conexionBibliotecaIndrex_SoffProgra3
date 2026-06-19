// Endpoints de tu API
const API_LIBROS    = 'http://localhost:8080/api/libros';
const API_AUTORES   = 'http://localhost:8080/api/autores';
const API_USUARIOS  = 'http://localhost:8080/api/usuarios';
const API_PRESTAMOS = 'http://localhost:8080/api/prestamos';


// ======== LIBROS ========
async function cargarLibros() {
    const response = await fetch(API_LIBROS);
    const datos = await response.json();
    document.getElementById('msg-libro-lista').textContent =
        JSON.stringify(datos, null, 2);
}

async function buscarLibroPorId() {
    const id = document.getElementById('libro-id').value;
    const response = await fetch(`${API_LIBROS}/${id}`);
    const datos = await response.json();
    document.getElementById('msg-libro-buscar').textContent =
        JSON.stringify(datos, null, 2);
}

async function crearLibro() {
    const libro = {
        titulo: document.getElementById('libro-titulo').value,
        categoria: document.getElementById('libro-categoria').value,
        disponible: document.getElementById('libro-disponible').value === "true"
    };
    const response = await fetch(API_LIBROS, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(libro)
    });
    const datos = await response.json();
    document.getElementById('msg-libro-crear').textContent =
        JSON.stringify(datos, null, 2);
}

async function actualizarLibro() {
    const id = document.getElementById('libro-upd-id').value;
    const libro = {
        titulo: document.getElementById('libro-upd-titulo').value,
        categoria: document.getElementById('libro-upd-categoria').value,
        disponible: document.getElementById('libro-upd-disponible').value === "true"
    };
    const response = await fetch(`${API_LIBROS}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(libro)
    });
    const datos = await response.json();
    document.getElementById('msg-libro-actualizar').textContent =
        JSON.stringify(datos, null, 2);
}

async function eliminarLibro() {
    const id = document.getElementById('libro-del-id').value;
    const response = await fetch(`${API_LIBROS}/${id}`, { method: 'DELETE' });
    const datos = await response.json();
    document.getElementById('msg-libro-eliminar').textContent =
        JSON.stringify(datos, null, 2);
}


// ======== AUTORES ========
async function cargarAutores() {
    const response = await fetch(API_AUTORES);
    const datos = await response.json();
    document.getElementById('msg-autor-lista').textContent =
        JSON.stringify(datos, null, 2);
}

async function buscarAutorPorId() {
    const id = document.getElementById('autor-id').value;
    const response = await fetch(`${API_AUTORES}/${id}`);
    const datos = await response.json();
    document.getElementById('msg-autor-buscar').textContent =
        JSON.stringify(datos, null, 2);
}

async function crearAutor() {
    const autor = {
        nombre: document.getElementById('autor-nombre').value,
        nacionalidad: document.getElementById('autor-nacionalidad').value,
        biografia: document.getElementById('autor-biografia').value
    };
    const response = await fetch(API_AUTORES, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(autor)
    });
    const datos = await response.json();
    document.getElementById('msg-autor-crear').textContent =
        JSON.stringify(datos, null, 2);
}


// ======== USUARIOS ========
async function cargarUsuarios() {
    const response = await fetch(API_USUARIOS);
    const datos = await response.json();
    document.getElementById('msg-usuario-lista').textContent =
        JSON.stringify(datos, null, 2);
}

async function buscarUsuarioPorId() {
    const id = document.getElementById('usuario-id').value;
    const response = await fetch(`${API_USUARIOS}/${id}`);
    const datos = await response.json();
    document.getElementById('msg-usuario-buscar').textContent =
        JSON.stringify(datos, null, 2);
}

async function crearUsuario() {
    const usuario = {
        nombre: document.getElementById('usuario-nombre').value,
        correo: document.getElementById('usuario-correo').value,
        membresia: document.getElementById('usuario-membresia').value
    };
    const response = await fetch(API_USUARIOS, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(usuario)
    });
    const datos = await response.json();
    document.getElementById('msg-usuario-crear').textContent =
        JSON.stringify(datos, null, 2);
}


// ======== PRÉSTAMOS ========
async function cargarPrestamos() {
    const response = await fetch(API_PRESTAMOS);
    const datos = await response.json();
    document.getElementById('msg-prestamo-lista').textContent =
        JSON.stringify(datos, null, 2);
}

async function buscarPrestamoPorId() {
    const id = document.getElementById('prestamo-id').value;
    const response = await fetch(`${API_PRESTAMOS}/${id}`);
    const datos = await response.json();
    document.getElementById('msg-prestamo-buscar').textContent =
        JSON.stringify(datos, null, 2);
}

async function crearPrestamo() {
    const prestamo = {
        usuarioId: parseInt(document.getElementById('prestamo-usuario').value),
        libroId: parseInt(document.getElementById('prestamo-libro').value),
        estado: document.getElementById('prestamo-estado').value,
        fechaInicio: document.getElementById('prestamo-fechaInicio').value,
        fechaDevolucion: document.getElementById('prestamo-fechaDevolucion').value
    };
    const response = await fetch(API_PRESTAMOS, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(prestamo)
    });
    const datos = await response.json();
    document.getElementById('msg-prestamo-crear').textContent =
        JSON.stringify(datos, null, 2);
}
