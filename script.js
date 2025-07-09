// Evento para guardar datos en el Local Storage
document.getElementById('saveButton').addEventListener('click', () => {
    const nameInput = document.getElementById('name');
    const ageInput = document.getElementById('age');

    // Validamos que los elementos existan
    if (!nameInput || !ageInput) {
        console.error('No se encontraron los campos de nombre o edad.');
        return;
    }

    // Obtenemos los valores ingresados por el usuario
    const name = nameInput.value.trim(); // Eliminamos espacios
    const age = parseInt(ageInput.value); // Convertimos a número

    // Validación: el nombre no debe estar vacío y la edad debe ser un número
    if (name && !isNaN(age)) {
        localStorage.setItem('userName', name);
        localStorage.setItem('userAge', age);

        console.log(`Datos guardados: ${name}, ${age} años`);
        displayData(); // Mostramos los datos en pantalla
        updateInteractionCount(); // Aumentamos el contador de interacciones
    } else {
        alert('Por favor, ingresa un nombre válido y una edad numérica.');
    }
});

// Función que muestra los datos almacenados en el Local Storage
function displayData() {
    const name = localStorage.getItem('userName');
    const age = localStorage.getItem('userAge');
    const outputDiv = document.getElementById('output');

    if (name && age) {
        outputDiv.textContent = `Hola ${name}, tienes ${age} años.`;
        console.log('ℹMostrando los datos guardados en pantalla.');
    } else {
        outputDiv.textContent = 'No hay datos almacenados.';
        console.log('ℹNo se encontraron datos en el almacenamiento local.');
    }
}

// Inicializar contador de interacciones si no existe
if (!sessionStorage.getItem('interactionCount')) {
    sessionStorage.setItem('interactionCount', 0);
}

// Función para actualizar y mostrar el contador de interacciones
function updateInteractionCount() {
    let count = parseInt(sessionStorage.getItem('interactionCount'));
    count++;
    sessionStorage.setItem('interactionCount', count);

    // Mostramos el contador en pantalla
    document.getElementById('counter').textContent = `Interacciones en esta sesión: ${count}`;
    console.log(`Contador actualizado: ${count} interacciones en esta sesión.`);
}

// Al cargar la página, mostrar datos y contador
window.onload = () => {
    displayData();
    updateInteractionCount();
    console.log('Página cargada. Datos y contador actualizados.');
};

// Evento para limpiar los datos del Local Storage
document.getElementById('clearButton').addEventListener('click', () => {
    localStorage.clear(); // Borra todo lo almacenado
    displayData(); // Actualiza la vista

    console.log('Datos borrados del almacenamiento local.');
});