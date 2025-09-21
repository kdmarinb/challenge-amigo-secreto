// Array para almacenar los nombres de los amigos
let amigos = [];

/**
 * Función para agregar un amigo a la lista
 */
function agregarAmigo() {
    // Capturar el valor del campo de entrada
    const inputAmigo = document.getElementById('amigo');
    const nombreAmigo = inputAmigo.value.trim();
    
    // Validar que el campo no esté vacío
    if (nombreAmigo === '') {
        alert('Por favor, inserte un nombre.');
        return;
    }
    
    // Verificar que el nombre no esté ya en la lista (opcional)
    if (amigos.includes(nombreAmigo)) {
        alert('Este nombre ya está en la lista.');
        inputAmigo.value = '';
        return;
    }
    
    // Agregar el nombre al array
    amigos.push(nombreAmigo);
    
    // Limpiar el campo de entrada
    inputAmigo.value = '';
    
    // Actualizar la visualización de la lista
    actualizarListaAmigos();
    
    // Limpiar resultado anterior si existe
    limpiarResultado();
}

/**
 * Función para actualizar la visualización de la lista de amigos
 */
function actualizarListaAmigos() {
    const listaAmigos = document.getElementById('listaAmigos');
    
    // Limpiar la lista actual
    listaAmigos.innerHTML = '';
    
    // Agregar cada amigo como un elemento de lista
    amigos.forEach((amigo, index) => {
        const li = document.createElement('li');
        li.textContent = amigo;
        li.setAttribute('data-index', index);
        listaAmigos.appendChild(li);
    });
}

/**
 * Función para realizar el sorteo del amigo secreto
 */
function sortearAmigo() {
    // Validar que haya amigos en la lista
    if (amigos.length === 0) {
        alert('No hay amigos en la lista. Agregue al menos un nombre antes de sortear.');
        return;
    }
    
    // Generar un índice aleatorio
    const indiceAleatorio = Math.floor(Math.random() * amigos.length);
    
    // Obtener el nombre sorteado
    const amigoSorteado = amigos[indiceAleatorio];
    
    // Mostrar el resultado
    mostrarResultado(amigoSorteado);
}

/**
 * Función para mostrar el resultado del sorteo
 * @param {string} nombreSorteado - El nombre del amigo sorteado
 */
function mostrarResultado(nombreSorteado) {
    const elementoResultado = document.getElementById('resultado');
    elementoResultado.innerHTML = `<li>El amigo secreto sorteado es: <strong>${nombreSorteado}</strong></li>`;
}

/**
 * Función para limpiar el resultado anterior
 */
function limpiarResultado() {
    const elementoResultado = document.getElementById('resultado');
    elementoResultado.innerHTML = '';
}

/**
 * Función para permitir agregar nombres con la tecla Enter
 */
function configurarEventos() {
    const inputAmigo = document.getElementById('amigo');
    
    // Agregar evento para la tecla Enter
    inputAmigo.addEventListener('keypress', function(event) {
        if (event.key === 'Enter') {
            agregarAmigo();
        }
    });
    
    // Enfocar el campo de entrada al cargar la página
    inputAmigo.focus();
}

// Configurar eventos cuando la página se carga
document.addEventListener('DOMContentLoaded', configurarEventos);