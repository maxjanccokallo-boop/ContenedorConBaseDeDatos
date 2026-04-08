// --- TU FUNCIÓN DE SALUDO ACTUAL (MANTENIDA) ---
function saludar() {
    const mensaje = '¡Hola desde el script! Gracias por visitar mi portafolio.';
    const saludoElement = document.getElementById('saludo');

    if (saludoElement) {
        saludoElement.textContent = mensaje;
        saludoElement.style.color = '#22d3ee'; 
    }
}

const botonSaludo = document.getElementById('boton-saludo');
if (botonSaludo) {
    botonSaludo.addEventListener('click', saludar);
}

// --- LÓGICA DEL FORMULARIO DE CONTACTO (MANTENIDA) ---
const formulario = document.querySelector('form');

if (formulario) {
    formulario.addEventListener('submit', async (e) => {
        e.preventDefault(); 

        const formData = new FormData(formulario);
        const data = new URLSearchParams(formData);

        try {
            const response = await fetch('/enviar-contacto', {
                method: 'POST',
                body: data
            });

            if (response.ok) {
                formulario.innerHTML = `
                    <div style="text-align: center; padding: 30px; border: 2px solid #22d3ee; border-radius: 15px; background: #1e293b;">
                        <h3 style="color: #22d3ee; margin-bottom: 10px; font-size: 1.5rem;">¡Solicitud Recibida!</h3>
                        <p style="color: white;">Muy pronto nos pondremos en contacto con usted.</p>
                    </div>
                `;
            }
        } catch (error) {
            console.error('Error al enviar:', error);
            alert('Hubo un problema al conectar con el servidor.');
        }
    });
}

// --- NUEVA LÓGICA: CONEXIÓN A BASE DE DATOS DOCKER ---

// Función para cargar y mostrar USUARIOS
async function cargarUsuarios() {
    try {
        const res = await fetch('/api/usuarios');
        const data = await res.json();
        const lista = document.getElementById('lista-usuarios');
        if (!lista) return;

        lista.innerHTML = ''; // Limpiar lista antes de cargar
        
        data.datos.forEach(user => {
            const li = document.createElement('li');
            li.className = "bg-slate-950/50 p-3 rounded-xl border border-slate-800 flex justify-between items-center text-sm";
            li.innerHTML = `
                <span class="text-slate-300">👤 ${user.nombre}</span> 
                <span class="text-cyan-500 font-mono text-xs">ID: ${user.id}</span>
            `;
            lista.appendChild(li);
        });
    } catch (error) {
        console.error("Error cargando usuarios de la DB:", error);
    }
}

// Función para cargar y mostrar PRODUCTOS
async function cargarProductos() {
    try {
        const res = await fetch('/api/productos');
        const data = await res.json();
        const lista = document.getElementById('lista-productos');
        if (!lista) return;

        lista.innerHTML = ''; // Limpiar lista
        
        data.datos.forEach(prod => {
            const li = document.createElement('li');
            li.className = "bg-slate-950/50 p-3 rounded-xl border border-slate-800 flex justify-between items-center text-sm";
            li.innerHTML = `
                <span class="text-slate-300">📦 ${prod.nombre}</span> 
                <span class="text-green-400 font-bold">$${prod.precio}</span>
            `;
            lista.appendChild(li);
        });
    } catch (error) {
        console.error("Error cargando productos de la DB:", error);
    }
}

// Ejecutar al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    cargarUsuarios();
    cargarProductos();
    console.log("Servidor de archivos: script.js cargado y conectado a la API.");
});