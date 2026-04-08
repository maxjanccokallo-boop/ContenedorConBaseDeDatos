const http = require('http');
const fs = require('fs');
const path = require('path');
const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'db_tarea',
    port: 3306, 
    user: 'root',
    password: 'root', 
    database: 'tarea_semana'
});


db.connect(err => {
    if (err) {
        console.error('❌ ERROR: ¿Encendiste el contenedor de Docker?', err.message);
    } else {
        console.log('✅ ¡Conectado al contenedor MySQL en el puerto 3306!');
        

        db.query("CREATE TABLE IF NOT EXISTS usuarios (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(100))");
        db.query("CREATE TABLE IF NOT EXISTS productos (id INT AUTO_INCREMENT PRIMARY KEY, nombre VARCHAR(100), precio INT)");
    }
});

const server = http.createServer((req, res) => {
    

    if (req.url === '/api/usuarios') {
    const listaNombres = ['Max Antony', 'Luis Perez', 'Ana Garcia', 'Pedro Hugo', 'Maria Rojas', 'Jose Quispe', 'Lucia Torres', 'Carlos Slim'];
    const nombreElegido = listaNombres[Math.floor(Math.random() * listaNombres.length)];
    
    db.query("INSERT INTO usuarios (nombre) VALUES (?)", [nombreElegido], (err) => {
        if (err) return console.error(err);
        db.query("SELECT * FROM usuarios", (err, rows) => {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ mensaje: "Usuario guardado en Docker", datos: rows }));
        });
    });
    return;
}


if (req.url === '/api/productos') {

    const listaProductos = [
        'Monitor Gamer 27"', 'Teclado Mecánico RGB', 'Mouse Inalámbrico', 
        'Laptop Tecsup Edition', 'Placa Arduino Uno', 'Módulo ESP32', 
        'Sensor Ultrasónico', 'Memoria RAM 16GB', 'Disco SSD 1TB'
    ];
    
    const productoElegido = listaProductos[Math.floor(Math.random() * listaProductos.length)];
    const precioAzar = Math.floor(Math.random() * 1500) + 50; // Precios entre 50 y 1550

    db.query("INSERT INTO productos (nombre, precio) VALUES (?, ?)", [productoElegido, precioAzar], (err) => {
        if (err) return console.error(err);
        db.query("SELECT * FROM productos", (err, rows) => {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ mensaje: "Producto guardado en Docker", datos: rows }));
        });
    });
    return;
}

    // RUTA POST: FORMULARIO DE CONTACTO
    if (req.method === 'POST' && req.url === '/enviar-contacto') {
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        req.on('end', () => {
            console.log("Datos de contacto recibidos:", body);
            res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
            res.end('OK'); 
        });
        return; 
    }

    // SERVIDOR DE ARCHIVOS ESTÁTICOS (HTML, CSS, JS)
    let urlSolicitada = req.url === '/' ? '/index.html' : req.url;
    // Si no tiene extensión, asumimos que es un archivo público
    const filePath = path.join(__dirname, 'public', urlSolicitada);
    const ext = path.extname(filePath);
    
    let contentType = 'text/html';
    switch (ext) {
        case '.js': contentType = 'text/javascript'; break;
        case '.css': contentType = 'text/css'; break;
        case '.json': contentType = 'application/json'; break;
        case '.png': contentType = 'image/png'; break;
        case '.jpg': contentType = 'image/jpeg'; break;
    }

    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(404, { 'Content-Type': 'text/html' });
            res.end('<h1>404 - No encontrado</h1>');
        } else {
            res.writeHead(200, { 'Content-Type': contentType });
            res.end(content, 'utf-8');
        }
    });
});

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`🚀 Servidor web en: http://localhost:${PORT}`);
});