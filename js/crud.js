// --------------------- CAPTURAMOS ELEMENTOS DEL DOM ---------------------
const fecha_cita = document.getElementById("date");
const nombre = document.getElementById("name");
const apellidos = document.getElementById("surname");
const dni = document.getElementById("documento");
const id = document.getElementById("identificador");
const fecha_nacimiento = document.getElementById("nacimiento");
const observaciones = document.getElementById("comentarios");
const botonGuardar = document.getElementById("guardar");

// --------------------- EVENTO BOTÓN GUARDAR ---------------------
botonGuardar.addEventListener("click", function() {

    // Validación del formulario
    if (
        !validarFecha() ||
        !validarNombre() ||
        !validarApellidos() ||
        !validarDNI() ||
        !validarID() ||
        !validarFechaNacimiento()
    ) {
        return; // Salir si alguna validación falla
    }

    // Crear objeto cliente con los datos del formulario(nuevo cliente o cita por guardar)
    const cliente = {
        id: id.value,
        nombre: nombre.value,
        apellidos: apellidos.value,
        dni: dni.value,
        fecha_cita: fecha_cita.value,
        fecha_nacimiento: fecha_nacimiento.value,
        observaciones: observaciones.value
    };

    // ********** Guardar en localStorage **********
    // Miramos las citas que haya en la clave "citas" sino hay crea un array vacío
    // Si hubiera alguna cita JSON.parse convierte el String en un array de objetos
    // puede que la clave no exista si es la 1º vez que guardamos una cita
    let clientes = JSON.parse(localStorage.getItem("citas")) || []; 
    clientes.push(cliente); // Se añade el nuevo cliente al array de objetos(clientes)                           
    localStorage.setItem("citas", JSON.stringify(clientes)); 
    // En localStorage guardamos en String lo que haya en el array de objetos clientes
    // Sino no existe la clave "citas" la crea en este momento

    // Ordenar por ID
    clientes.sort((a, b) => Number(a.id) - Number(b.id));

    // Guardar en localStorage
    localStorage.setItem("citas", JSON.stringify(clientes));

    // Limpiar formulario
    document.querySelector("form").reset();

    // Reconstruir tabla
    mostrarTabla();
});

// --------------------- FUNCIONES GLOBALES ---------------------
function mostrarTabla() {
    const tbody = document.getElementById("body");
    tbody.innerHTML = ""; // Limpiar tabla
    // innerHTML interpreta HTML  
    const clientes = JSON.parse(localStorage.getItem("citas")) || [];

    clientes.forEach(cliente => {
        const fila = document.createElement("tr"); // Creamos la fila y etiqueta de cierre </tr> de forma automatica

        fila.insertCell(0).textContent = cliente.id; // inserCell() crea celda automaticamente
        fila.insertCell(1).textContent = cliente.nombre; // textContert inserta texto literal no interpreta etiquetas HTML
        fila.insertCell(2).textContent = cliente.apellidos;
        fila.insertCell(3).textContent = cliente.dni;
        fila.insertCell(4).textContent = cliente.fecha_cita;
        fila.insertCell(5).textContent = cliente.fecha_nacimiento;
        fila.insertCell(6).textContent = cliente.observaciones;

        const celdaBotones = document.createElement("td"); // Creamos la celda que contiene los botones

        const botonEditar = document.createElement("button"); // Creamos el botón Editar
        botonEditar.textContent = "Editar"; // El texto que aparece en el botón
        botonEditar.style.background = "#3EB489"; // Color de fondo del botón
        botonEditar.style.margin = "2px"; // Margen de separación entre los botones
        botonEditar.style.width = "70px"; // Ancho del botón

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";
        botonEliminar.style.background = "#E57373";
        botonEliminar.style.margin = "2px";
        botonEliminar.style.width = "70px";

        celdaBotones.appendChild(botonEditar); // Agregamos a la celda el botón Editar
        celdaBotones.appendChild(botonEliminar);  // Agregamos a la celda el botón Eliminar
        fila.appendChild(celdaBotones); // Agregamos a la fila la celda de los botones
        tbody.appendChild(fila); // Añandimos la fila a la tabla   
        

        // --------------------- EVENTO BORRAR ---------------------
        botonEliminar.addEventListener("click", function() {
            let clientesActualizados = JSON.parse(localStorage.getItem("citas")) || [];
            clientesActualizados = clientesActualizados.filter(c => c.id !== cliente.id);
            localStorage.setItem("citas", JSON.stringify(clientesActualizados));
            mostrarTabla();
            /* Creamos una variable nueva let ClientesActualizados donde guardar los objetos
               porque la variable clientes no esta actualizada ya que los botones se crean
               despues*/
            // filter() crea un nuevo array sin modificar el original y luego sobreescribe
            /* (c => c.id !== cliente.id)
               Estamos comparando cada id del objeto (c.id) con el id del cliente asociado
               al botón (cliente.id).
               Todo cliente cuyo id sea distinto se mantiene.
               Solo se elimina el cliente que coincide exactamente.
            */            
        });

        // --------------------- EVENTO EDITAR ---------------------
        botonEditar.addEventListener("click", function() {
            // Pasar datos de la fila a los inputs
            id.value = cliente.id;
            nombre.value = cliente.nombre;
            apellidos.value = cliente.apellidos;
            dni.value = cliente.dni;
            fecha_cita.value = cliente.fecha_cita;
            fecha_nacimiento.value = cliente.fecha_nacimiento;
            observaciones.value = cliente.observaciones;

           // Eliminar temporalmente del localStorage para no duplicar al guardar
            let clientesActualizados = JSON.parse(localStorage.getItem("citas")) || [];
            clientesActualizados = clientesActualizados.filter(c => c.id !== cliente.id);
            localStorage.setItem("citas", JSON.stringify(clientesActualizados));            

            mostrarTabla();
        });
    });
}

// --------------------- EVENTO AL CARGAR LA PÁGINA ---------------------
window.addEventListener("DOMContentLoaded", mostrarTabla);

// mostrarTabla es una referencia a una función
// la funcion no es llamada hasta que se produzca el evento "DOMContentLoaded".
// significa que el HTML esta cargado y el DOM esta en memoria
// no se puede manipular del DOM anes de que este cargado en memoria