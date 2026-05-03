/**
 * Clase principal para guardar los datos del mapa 
 * Aqui se manejan las ciudades (nodos), las rutas (aristas) y los algoritmos
 */
class ModeloGrafos {
    /**
     * Arranca el modelo de datos. 
     * Busca si ya hay ciudades guardadas en el navegador, y si esta vacio, carga el mapa por defecto.
     */
    constructor() {
        this.ciudades = JSON.parse(localStorage.getItem('sonora_v3_nodos')) || [];
        this.aristas = JSON.parse(localStorage.getItem('sonora_v3_aristas')) || [];
        if (this.ciudades.length === 0) this.iniciarValoresITSON();
    }

    /**
     * Guarda la lista de ciudades y rutas en el LocalStorage para que no se borren al recargar
     */
    guardar() {
        localStorage.setItem('sonora_v3_nodos', JSON.stringify(this.ciudades));
        localStorage.setItem('sonora_v3_aristas', JSON.stringify(this.aristas));
    }

    /**
     * Pone el mapa de Sonora como viene de fabrica con los datos del proyecto
     * Limpia todo y registra las ciudades base y sus conexiones
     */
    iniciarValoresITSON() {
        this.ciudades = []; this.aristas = [];
        const base = [
            { n: "Nogales", x: 460, y: 145 }, { n: "Agua Prieta", x: 605, y: 142 }, { n: "Magdalena", x: 442, y: 209 },
            { n: "Caborca", x: 337, y: 195 }, { n: "Hermosillo", x: 465, y: 336 }, { n: "San Carlos", x: 437, y: 419 },
            { n: "Guaymas", x: 460, y: 426 }, { n: "Empalme", x: 481, y: 414 }, { n: "Obregon", x: 540, y: 437 },
            { n: "Navojoa", x: 590, y: 496 }, { n: "bahia de Kino", x: 362, y: 356 }, { n: "La colorada", x: 517, y: 371 },
            { n: "Alamos", x: 655, y: 504 }, { n: "Puerto lobo", x: 272, y: 225 }, { n: "Puerto Peñasco", x: 196, y: 130 },
            { n: "Puerto libertad", x: 282, y: 260 }
        ];
        base.forEach(c => this.ciudades.push({ nombre: c.n, x: c.x, y: c.y }));
        const ruts = [
            { o: "Guaymas", d: "San Carlos", k: 22, c: 0 }, { o: "Guaymas", d: "Empalme", k: 13, c: 0 }, { o: "Guaymas", d: "Hermosillo", k: 135, c: 114 }, 
            { o: "Obregon", d: "Navojoa", k: 67, c: 114 }, { o: "Obregon", d: "Empalme", k: 122, c: 114 }, { o: "Hermosillo", d: "Empalme", k: 139, c: 162 }, 
            { o: "Hermosillo", d: "Nogales", k: 279, c: 114 }, { o: "Nogales", d: "Magdalena", k: 90, c: 38 }, { o: "Hermosillo", d: "Magdalena", k: 189, c: 114 }, 
            { o: "Alamos", d: "Navojoa", k: 52, c: 0 }, { o: "San Carlos", d: "Hermosillo", k: 137, c: 114 }, { o: "Empalme", d: "Hermosillo", k: 139, c: 162 }, 
            { o: "Empalme", d: "La colorada", k: 190, c: 48 }, { o: "La colorada", d: "San Carlos", k: 188, c: 114 }, { o: "La colorada", d: "Hermosillo", k: 51, c: 0 }, 
            { o: "Hermosillo", d: "bahia de Kino", k: 108, c: 0 }, { o: "Agua Prieta", d: "Magdalena", k: 190, c: 38 }, { o: "Caborca", d: "Magdalena", k: 123, c: 132 }, 
            { o: "Caborca", d: "Puerto Peñasco", k: 176, c: 0 }, { o: "Caborca", d: "Puerto lobo", k: 138, c: 0 }, { o: "Hermosillo", d: "Puerto libertad", k: 245, c: 0 }, 
            { o: "Puerto Peñasco", d: "Puerto lobo", k: 170, c: 0 }, { o: "Puerto lobo", d: "Puerto libertad", k: 51, c: 0 }, { o: "Puerto libertad", d: "bahia de Kino", k: 188, c: 0 }, 
            { o: "Hermosillo", d: "Agua Prieta", k: 382, c: 0 }, { o: "Hermosillo", d: "Caborca", k: 280, c: 132 }, { o: "Magdalena", d: "Caborca", k: 123, c: 132 }, 
            { o: "Agua Prieta", d: "Nogales", k: 194, c: 0 }, { o: "bahia de Kino", d: "Caborca", k: 315, c: 0 }, { o: "Puerto libertad", d: "Caborca", k: 145, c: 0 }, 
            { o: "La colorada", d: "Obregon", k: 215, c: 0 }, { o: "Hermosillo", d: "Obregon", k: 252, c: 210 }, { o: "Navojoa", d: "Empalme", k: 185, c: 228 } 
        ];
        ruts.forEach(r => this.aristas.push({ origen: r.o, destino: r.d, km: r.k, costo: r.c }));
        this.guardar();
    }

    /**
     * Agrega una ciudad nueva al mapa
     * 
     * @param {string} n - El nombre que le pusimos a la ciudad
     * @param {number} x - Coordenada X del clic
     * @param {number} y - Coordenada Y del clic
     */
    agregarCiudad(n, x, y) { this.ciudades.push({ nombre: n, x, y }); this.guardar(); refresh(); }

    /**
     * Le cambia el nombre a una ciudad y actualiza las rutas que la usaban.
     * 
     * @param {string} orig - El nombre viejo de la ciudad.
     * @param {string} nuevo - El nombre nuevo.
     */
    editarCiudad(orig, nuevo) { const c = this.ciudades.find(c => c.nombre === orig); if (c) { c.nombre = nuevo; this.aristas.forEach(a => { if (a.origen === orig) a.origen = nuevo; if (a.destino === orig) a.destino = nuevo; }); this.guardar(); refresh(); } }

    /**
     * Borra una ciudad por completo y elimina todas las rutas que llegaban o salian de ahi.
     *
     */
    eliminarCiudad(n) { this.ciudades = this.ciudades.filter(c => c.nombre !== n); this.aristas = this.aristas.filter(a => a.origen !== n && a.destino !== n); this.guardar(); refresh(); }

    /**
     * Crea una ruta nueva entre dos ciudades o actualiza una si ya existia.
     * 
     * @param {string} o - Ciudad de salida.
     * @param {string} d - Ciudad de llegada.
     * @param {number} k - Distancia en kilometros.
     * @param {number} c - Costo del peaje.
     */
    vincular(o, d, k, c) { if (o === d) return; const index = this.aristas.findIndex(a => (a.origen === o && a.destino === d) || (a.origen === d && a.destino === o)); if (index !== -1) { this.aristas[index] = { origen: o, destino: d, km: k, costo: c }; } else { this.aristas.push({ origen: o, destino: d, km: k, costo: c }); } this.guardar(); refresh(); }

    /**
     * Borra la ruta que conecta dos ciudades especificas.
     * 
     * @param {string} o - Ciudad de origen.
     * @param {string} d - Ciudad de destino.
     */
    eliminarArista(o, d) { this.aristas = this.aristas.filter(a => !((a.origen === o && a.destino === d) || (a.origen === d && a.destino === o))); this.guardar(); refresh(); }

    /**
     * Aplica el algoritmo de Dijkstra para buscar la ruta mas corta (menos kilometros).
     *
     */
    dijkstra(origen, destino) {
        let dist = {}; let prev = {}; let q = new Set();
        this.ciudades.forEach(c => { dist[c.nombre] = Infinity; prev[c.nombre] = null; q.add(c.nombre); });
        dist[origen] = 0;
        
        while (q.size > 0) {
            let u = null; for (let n of q) { if (u === null || dist[n] < dist[u]) u = n; }
            if (dist[u] === Infinity || u === destino) break; 
            q.delete(u);
            
            const vecinos = this.aristas.filter(a => a.origen === u || a.destino === u);
            for (let arista of vecinos) {
                const v = arista.origen === u ? arista.destino : arista.origen;
                if (q.has(v)) { let alt = dist[u] + arista.km; if (alt < dist[v]) { dist[v] = alt; prev[v] = u; } }
            }
        }
        
        let p = []; let c = destino; if (prev[c] || c === origen) { while (c) { p.unshift(c); c = prev[c]; } }
        return { path: p, total: dist[destino] };
    }

    /**
     * Aplica el algoritmo de Bellman-Ford para buscar la ruta mas barata (menos peaje).
     * 
     */
    bellmanFord(origen, destino) {
        let dist = {}; let prev = {};
        this.ciudades.forEach(c => { dist[c.nombre] = Infinity; prev[c.nombre] = null; });
        dist[origen] = 0;
        
        for (let i = 1; i < this.ciudades.length; i++) {
            for (let arista of this.aristas) {
                let u = arista.origen, v = arista.destino, peso = arista.costo;
                if (dist[u] !== Infinity && dist[u] + peso < dist[v]) { dist[v] = dist[u] + peso; prev[v] = u; }
                if (dist[v] !== Infinity && dist[v] + peso < dist[u]) { dist[u] = dist[v] + peso; prev[u] = v; }
            }
        }
        
        let p = []; let c = destino; if (prev[c] || c === origen) { while (c) { p.unshift(c); c = prev[c]; } }
        return { path: p, total: dist[destino] };
    }
}

/**
 * Clase que se encarga de todo lo visual: dibujar el mapa, los puntos y las animaciones.
 */
class MapaUI {
    /**
     * Prepara el canvas y carga las imagenes que usamos en el mapa.
     * 
     * @param {ModeloGrafos} modelo - Le pasamos el modelo para saber que dibujar.
     */
    constructor(modelo) {
        this.canvas = document.getElementById('mapCanvas'); this.ctx = this.canvas.getContext('2d');
        this.animCanvas = document.getElementById('animCanvas'); this.actx = this.animCanvas.getContext('2d');
        this.modelo = modelo;
        
        this.imgMapa = new Image(); this.imgMapa.src = 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Mexico_Sonora_topographic_location_map.png/250px-Mexico_Sonora_topographic_location_map.png';
        this.iconOrigen = new Image(); this.iconOrigen.src = 'https://cdn-icons-png.flaticon.com/512/3202/3202926.png';
        this.iconDestino = new Image(); this.iconDestino.src = 'https://cdn-icons-png.flaticon.com/512/684/684908.png';

        this.imagenesCargadas = 0;
        const contar = () => { if (++this.imagenesCargadas === 3) this.dibujarBase(); };
        this.imgMapa.onload = contar; this.iconOrigen.onload = contar; this.iconDestino.onload = contar;

        this.rutaEstatica = []; this.animationId = null; this.dragNode = null; this.ciudadSeleccionada = null;
        this.initEvents();
    }

    /**
     * Configura los clics del mouse para arrastrar ciudades o seleccionarlas.
     */
    initEvents() {
        this.canvas.addEventListener('mousedown', (e) => { const p = this.getPos(e); this.dragNode = this.modelo.ciudades.find(c => Math.hypot(c.x - p.x, c.y - p.y) < 12); });
        window.addEventListener('mousemove', (e) => { if (this.dragNode) { const p = this.getPos(e); this.dragNode.x = p.x; this.dragNode.y = p.y; this.dibujarBase(); } });
        window.addEventListener('mouseup', () => { if (this.dragNode) { this.dragNode = null; this.modelo.guardar(); } });

        this.canvas.addEventListener('click', (e) => {
            if (this.dragNode) return;
            const p = this.getPos(e);
            const nodo = this.modelo.ciudades.find(c => Math.hypot(c.x - p.x, c.y - p.y) < 12);
            if (nodo) {
                if (this.ciudadSeleccionada === nodo.nombre) { this.cerrarInfo(); }
                else { this.ciudadSeleccionada = nodo.nombre; document.getElementById('resBox').classList.add('hidden'); this.mostrarInfoColindancias(nodo.nombre); this.dibujarBase(); }
            } else { this.cerrarInfo(); document.getElementById('inX').value = Math.round(p.x); document.getElementById('inY').value = Math.round(p.y); }
        });
        window.addEventListener('keydown', (e) => { if (e.key === 'Escape') this.cerrarInfo(); });
    }

    /**
     * Nos dice en que coordenadas exactas del canvas hizo clic el usuario.
     * 
     * @param {MouseEvent} e - El evento del clic.
     * @returns {Object} Regresa un objeto con X y Y.
     */
    getPos(e) { const r = this.canvas.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; }

    /**
     * Quita la ventanita de informacion y deselecciona la ciudad.
     */
    cerrarInfo() {
        this.ciudadSeleccionada = null;
        document.querySelector('.overlay-info').style.display = 'none';
        this.dibujarBase();
    }

    /**
     * Muestra una ventanita flotante con la lista de ciudades conectadas a la que seleccionamos.
     * 
     * @param {string} nombre - Nombre de la ciudad a la que le dimos clic.
     */
    mostrarInfoColindancias(nombre) {
        const vecinas = this.modelo.aristas.filter(a => a.origen === nombre || a.destino === nombre);
        const panel = document.querySelector('.overlay-info');
        let html = `
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 8px;">
                <h4 style="margin: 0; color: var(--primary);">${nombre} conecta con:</h4>
                <button onclick="mapa.cerrarInfo()" style="background:none; border:none; color:var(--danger); cursor:pointer; padding: 0 5px; font-size: 1.2rem;"><i class="fas fa-times"></i></button>
            </div>
            <ul style="list-style: none; padding: 0; font-size: 0.85rem; margin: 0;">`;
        if(vecinas.length === 0) {
            html += `<li style="color: #64748b;">No tiene conexiones registradas</li>`;
        } else {
            vecinas.forEach((v, index) => {
                const otro = v.origen === nombre ? v.destino : v.origen;
                const retraso = index * 0.08; 
                html += `<li class="animar-item" style="animation-delay: ${retraso}s; padding: 6px 0; border-bottom: 1px solid var(--border); display: flex; justify-content: space-between; align-items: center;">
                    <div>
                        <strong>${otro}</strong><br>
                        <span style="color: #64748b; font-size: 0.8rem;">
                            <i class="fas fa-road" style="color:#94a3b8;"></i> ${v.km} km | 
                            <i class="fas fa-money-bill-wave" style="color:#10b981;"></i> $${v.costo}
                        </span>
                    </div>
                    <div style="display: flex; gap: 4px; margin-left: 10px;">
                        <button class="btn-tiny" onclick="editarAristaDesdePanel('${nombre}', '${otro}', ${v.km}, ${v.costo})" style="color: var(--primary); border-color: var(--primary);" title="Editar"><i class="fas fa-edit"></i></button>
                        <button class="btn-tiny del" onclick="borrarAristaDesdePanel('${nombre}', '${otro}')" title="Eliminar"><i class="fas fa-trash"></i></button>
                    </div>
                </li>`;
            });
        }
        html += `</ul>`;
        panel.innerHTML = html; panel.style.display = 'block'; 
    }

    /**
     * Dibuja todo desde cero: la imagen de fondo, las lineas y los circulos de las ciudades.
     */
    dibujarBase() {
        this.ctx.clearRect(0, 0, 800, 600);
        this.ctx.drawImage(this.imgMapa, 0, 0, 800, 600);
        
        let vecinasNombres = [];
        if (this.ciudadSeleccionada) {
            const vecinas = this.modelo.aristas.filter(a => a.origen === this.ciudadSeleccionada || a.destino === this.ciudadSeleccionada);
            vecinas.forEach(v => vecinasNombres.push(v.origen === this.ciudadSeleccionada ? v.destino : v.origen));
        }

        this.modelo.aristas.forEach(a => {
            const o = this.modelo.ciudades.find(c => c.nombre === a.origen);
            const d = this.modelo.ciudades.find(c => c.nombre === a.destino);
            if (o && d) {
                this.ctx.beginPath();
                const esColindante = (this.ciudadSeleccionada === a.origen || this.ciudadSeleccionada === a.destino);
                if (esColindante) { this.ctx.strokeStyle = '#f59e0b'; this.ctx.lineWidth = 4; } 
                else { this.ctx.strokeStyle = 'rgba(100,100,100,0.6)'; this.ctx.lineWidth = 2; }
                this.ctx.moveTo(o.x, o.y); this.ctx.lineTo(d.x, d.y); this.ctx.stroke();
            }
        });

        if (this.rutaEstatica.length > 0 && this.animationId !== "animando" && this.animationId === null) {
            this.ctx.strokeStyle = '#10b981'; this.ctx.lineWidth = 6; this.ctx.beginPath();
            for (let i = 0; i < this.rutaEstatica.length - 1; i++) {
                const p1 = this.modelo.ciudades.find(c => c.nombre === this.rutaEstatica[i]);
                const p2 = this.modelo.ciudades.find(c => c.nombre === this.rutaEstatica[i+1]);
                this.ctx.moveTo(p1.x, p1.y); this.ctx.lineTo(p2.x, p2.y);
            }
            this.ctx.stroke();
        }

        this.modelo.ciudades.forEach(c => {
            const active = this.rutaEstatica.includes(c.nombre);
            const seleccionada = (c.nombre === this.ciudadSeleccionada);
            const esVecina = vecinasNombres.includes(c.nombre);
            const esInicio = this.rutaEstatica.length > 0 && this.rutaEstatica[0] === c.nombre;
            const esFin = this.rutaEstatica.length > 0 && this.rutaEstatica[this.rutaEstatica.length-1] === c.nombre;

            if (esInicio) this.ctx.drawImage(this.iconOrigen, c.x-12, c.y-12, 24, 24);
            else if (esFin) this.ctx.drawImage(this.iconDestino, c.x-12, c.y-24, 24, 24);
            else {
                if (seleccionada) { this.ctx.fillStyle = '#ea580c'; } 
                else if (active) { this.ctx.fillStyle = '#10b981'; } 
                else if (esVecina) { this.ctx.fillStyle = '#fbbf24'; } 
                else { this.ctx.fillStyle = '#2563eb'; }
                this.ctx.beginPath(); this.ctx.arc(c.x, c.y, seleccionada ? 10 : 8, 0, Math.PI*2); this.ctx.fill();
            }
            this.ctx.fillStyle = getComputedStyle(document.body).getPropertyValue('--text-on-map').trim() || '#0f172a';
            this.ctx.font = (seleccionada || esInicio || esFin) ? 'bold 14px sans-serif' : 'bold 12px sans-serif';
            let textOffsetY = (esInicio || esFin) ? 20 : 4;
            this.ctx.fillText(c.nombre, c.x+12, c.y+textOffsetY);
        });
    }

    /**
     * Dibuja la ruta ganadora poco a poco para que se vea como una animacion fluida.
     * 
     * @param {string[]} path - Arreglo con el orden de las ciudades que forman la ruta.
     */
    iniciarAnimacionRuta(path) {
        if (this.animationId && this.animationId !== "animando") cancelAnimationFrame(this.animationId);
        this.rutaEstatica = path;
        
        this.animationId = "animando";
        this.dibujarBase(); 
        
        const puntos = path.map(n => this.modelo.ciudades.find(c => c.nombre === n)).filter(c => c);
        if(puntos.length < 2) { this.animationId = null; return; }

        let start = null;
        const duration = 500 * (puntos.length - 1);
        
        const loop = (now) => {
            if (!start) start = now;
            const p = Math.min((now - start) / duration, 1);
            this.actx.clearRect(0, 0, 800, 600);
            this.actx.strokeStyle = '#10b981'; this.actx.lineWidth = 6; this.actx.lineJoin = 'round'; this.actx.lineCap = 'round';
            this.actx.beginPath();
            
            const tramoActual = Math.floor(p * (puntos.length - 1));
            for (let i = 0; i < tramoActual; i++) { 
                this.actx.moveTo(puntos[i].x, puntos[i].y); 
                this.actx.lineTo(puntos[i+1].x, puntos[i+1].y); 
            }
            
            if (p < 1 && tramoActual < puntos.length - 1) {
                const p1 = puntos[tramoActual], p2 = puntos[tramoActual+1];
                const subP = (p * (puntos.length - 1)) - tramoActual;
                this.actx.moveTo(p1.x, p1.y); 
                this.actx.lineTo(p1.x + (p2.x - p1.x) * subP, p1.y + (p2.y - p1.y) * subP);
                this.actx.stroke(); 
                this.animationId = requestAnimationFrame(loop);
            } else { 
                this.actx.stroke(); 
                this.animationId = null; 
                this.actx.clearRect(0, 0, 800, 600); 
                this.dibujarBase(); 
            }
        };
        this.animationId = requestAnimationFrame(loop);
    }
}

// Instanciar clases principales
const modelo = new ModeloGrafos();
const mapa = new MapaUI(modelo);

// Logica de Modo Oscuro
const btnDark = document.getElementById('btnDarkMode');
if (localStorage.getItem('theme') === 'dark') { document.body.classList.add('dark'); btnDark.innerHTML = '<i class="fas fa-sun"></i>'; }
btnDark.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    if (document.body.classList.contains('dark')) { btnDark.innerHTML = '<i class="fas fa-sun"></i>'; localStorage.setItem('theme', 'dark'); } 
    else { btnDark.innerHTML = '<i class="fas fa-moon"></i>'; localStorage.setItem('theme', 'light'); }
    mapa.dibujarBase(); 
});

/**
 * Ayuda a refrescar las listas y los selectores del menu cada vez que agregamos o borramos algo.
 */
function refresh() {
    mapa.dibujarBase();
    ['selDe', 'selA', 'calcDe', 'calcA'].forEach(id => {
        const s = document.getElementById(id); const val = s.value; s.innerHTML = '';
        modelo.ciudades.forEach(c => s.add(new Option(c.nombre, c.nombre)));
        if (modelo.ciudades.some(c => c.nombre === val)) s.value = val;
    });

    const lC = document.getElementById('listaCiudadesUI'); lC.innerHTML = '';
    modelo.ciudades.forEach(c => {
        const li = document.createElement('li'); li.className = 'ui-item animar-item';
        li.innerHTML = `<span><i class="fas fa-city" style="color: var(--primary); margin-right: 5px;"></i>${c.nombre}</span> <div>
            <button class="btn-tiny" onclick="editarNombreUI('${c.nombre}')"><i class="fas fa-edit"></i></button>
            <button class="btn-tiny del" onclick="borrarCUI('${c.nombre}')"><i class="fas fa-trash"></i></button>
        </div>`;
        lC.appendChild(li);
    });

    const lA = document.getElementById('listaAristasUI'); lA.innerHTML = '';
    modelo.aristas.forEach(a => {
        const li = document.createElement('li'); li.className = 'ui-item animar-item';
        li.innerHTML = `<span>${a.origen} <i class="fas fa-arrows-alt-h" style="color: #64748b; margin: 0 4px;"></i> ${a.destino}</span>
            <span style="font-size:0.75rem; color:#64748b;">${a.km}km / $${a.costo}</span>
            <button class="btn-tiny del" onclick="borrarAUI('${a.origen}', '${a.destino}')"><i class="fas fa-trash"></i></button>`;
        lA.appendChild(li);
    });
}

// ==========================================
// FUNCIONES CON SWEETALERT2
// ==========================================

window.editarNombreUI = async (n) => { 
    const { value: nuevo } = await Swal.fire({
        title: `Editar Ciudad`,
        input: 'text',
        inputValue: n,
        showCancelButton: true,
        confirmButtonText: 'Guardar',
        cancelButtonText: 'Cancelar',
        confirmButtonColor: 'var(--primary)'
    });
    if (nuevo && nuevo !== n) {
        if(modelo.ciudades.some(c => c.nombre === nuevo)) {
            Swal.fire('Error', 'Ese nombre ya esta en uso', 'error');
            return;
        }
        modelo.editarCiudad(n, nuevo); 
        Swal.fire('Actualizado!', 'El nombre fue modificado con exito.', 'success');
    }
};

window.borrarCUI = async (n) => { 
    const res = await Swal.fire({
        title: `¿Borrar ${n}?`,
        text: "Se perderan todas sus conexiones.",
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: 'var(--danger)',
        confirmButtonText: 'Si, borrar',
        cancelButtonText: 'Cancelar'
    });
    if (res.isConfirmed) {
        modelo.eliminarCiudad(n); 
        Swal.fire('Eliminada', 'La ciudad ha sido borrada.', 'success');
    }
};

window.borrarAUI = async (o, d) => { 
    const res = await Swal.fire({
        title: `¿Eliminar conexion?`,
        text: `Se borrara la ruta entre ${o} y ${d}.`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: 'var(--danger)',
        confirmButtonText: 'Si, eliminar',
        cancelButtonText: 'Cancelar'
    });
    if (res.isConfirmed) {
        modelo.eliminarArista(o, d); 
        Swal.fire('Eliminada', 'La conexion ha sido borrada.', 'success');
    }
};

window.borrarAristaDesdePanel = async (o, d) => {
    const res = await Swal.fire({
        title: `¿Eliminar conexion?`,
        text: `Ruta entre ${o} y ${d}.`,
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: 'var(--danger)',
        confirmButtonText: 'Si, eliminar',
        cancelButtonText: 'Cancelar'
    });
    if (res.isConfirmed) {
        modelo.eliminarArista(o, d);
        if (mapa.ciudadSeleccionada) mapa.mostrarInfoColindancias(mapa.ciudadSeleccionada);
        Swal.fire('Eliminada', 'La conexion se ha quitado.', 'success');
    }
};

window.editarAristaDesdePanel = async (o, d, kmAct, costAct) => {
    const { value: formValues } = await Swal.fire({
        title: `Modificar ruta`,
        html: `
            <div style="text-align: left; margin-top: 15px;">
                <label style="font-size: 0.9rem; font-weight: bold; color: var(--text);">Distancia (KM):</label>
                <input id="swal-input1" class="swal2-input" type="number" value="${kmAct}" style="width: 100%; margin-bottom: 15px;">
                <label style="font-size: 0.9rem; font-weight: bold; color: var(--text);">Peaje ($):</label>
                <input id="swal-input2" class="swal2-input" type="number" value="${costAct}" style="width: 100%;">
            </div>`,
        focusConfirm: false,
        showCancelButton: true,
        confirmButtonText: 'Guardar cambios',
        cancelButtonText: 'Cancelar',
        confirmButtonColor: 'var(--success)',
        preConfirm: () => {
            const k = parseInt(document.getElementById('swal-input1').value);
            const c = parseInt(document.getElementById('swal-input2').value);
            if (isNaN(k) || isNaN(c)) {
                Swal.showValidationMessage('Ingresa valores numericos validos');
                return false;
            }
            return [k, c];
        }
    });

    if (formValues) {
        modelo.vincular(o, d, formValues[0], formValues[1]);
        if (mapa.ciudadSeleccionada) mapa.mostrarInfoColindancias(mapa.ciudadSeleccionada);
        Swal.fire('Guardado', 'Los datos de la ruta fueron actualizados.', 'success');
    }
};

// ==========================================
// EVENTOS DE BOTONES
// ==========================================

document.getElementById('btnNuevaCiudad').addEventListener('click', () => {
    const n = document.getElementById('inNombre').value; 
    const x = parseInt(document.getElementById('inX').value); 
    const y = parseInt(document.getElementById('inY').value);
    
    if (n && !isNaN(x)) { 
        if (modelo.ciudades.some(c => c.nombre === n)) {
            Swal.fire('Oops...', 'Esa ciudad ya esta registrada.', 'warning');
            return;
        }
        modelo.agregarCiudad(n, x, y); 
        document.getElementById('inNombre').value = ''; 
        Swal.fire({icon: 'success', title: 'Agregada', text: `Ciudad ${n} registrada.`, timer: 1500, showConfirmButton: false});
    } else {
        Swal.fire('Atencion', 'Selecciona una ubicacion en el mapa y escribe un nombre.', 'info');
    }
});

document.getElementById('btnVincular').addEventListener('click', () => {
    const o = document.getElementById('selDe').value; 
    const d = document.getElementById('selA').value;
    const k = parseInt(document.getElementById('inDist').value); 
    const c = parseInt(document.getElementById('inCost').value);
    
    if (o === d) {
        Swal.fire('Error', 'El origen y el destino no pueden ser iguales.', 'error');
        return;
    }
    
    if (!isNaN(k) && !isNaN(c)) {
        modelo.vincular(o, d, k, c);
        Swal.fire({icon: 'success', title: 'Vinculado', text: `Ruta de ${o} a ${d} guardada.`, timer: 1500, showConfirmButton: false});
    } else {
        Swal.fire('Atencion', 'Ingresa una distancia (KM) y costo validos.', 'info');
    }
});

/**
 * Revisa que boton apreto el usuario para saber si tiene que mandar a llamar a Dijkstra o a Bellman-Ford.
 * 
 * @param {string} tipo - Le pasamos 'km' si queremos la distancia, o 'costo' para el peaje.
 */
function calcular(tipo) {
    const o = document.getElementById('calcDe').value, d = document.getElementById('calcA').value;
    if (o === d) {
        Swal.fire('Ruta invalida', 'El origen y el destino no pueden ser iguales.', 'warning');
        return;
    }
    
    const r = tipo === 'km' ? modelo.dijkstra(o, d) : modelo.bellmanFord(o, d);
    
    document.getElementById('resBox').classList.remove('hidden');
    document.getElementById('resTitulo').innerText = tipo === 'km' ? 'Ruta Corta' : 'Ruta Barata';
    mapa.cerrarInfo();

    if (r.path.length === 0 || r.total === Infinity) {
        document.getElementById('resPath').innerText = 'Sin conexion'; 
        document.getElementById('resVal').innerText = '';
        mapa.rutaEstatica = []; mapa.dibujarBase();
        Swal.fire('Sin ruta', `No existe un camino factible entre ${o} y ${d}.`, 'error');
    } else {
        document.getElementById('resPath').innerHTML = `<i class="fas fa-map-signs"></i> ${r.path.join(' <i class="fas fa-angle-right" style="font-size:0.7rem; color:#64748b;"></i> ')}`;
        let tKm = 0; let tCost = 0;
        for (let i = 0; i < r.path.length - 1; i++) {
            const tramo = modelo.aristas.find(a => (a.origen === r.path[i] && a.destino === r.path[i+1]) || (a.origen === r.path[i+1] && a.destino === r.path[i]));
            if (tramo) { tKm += tramo.km; tCost += tramo.costo; }
        }
        document.getElementById('resVal').innerHTML = `<i class="fas fa-road" style="color:#64748b;"></i> ${tKm} KM | <i class="fas fa-money-bill-wave" style="color:var(--success);"></i> $${tCost}`;
        mapa.iniciarAnimacionRuta(r.path);
    }
}

document.getElementById('btnDijkstra').addEventListener('click', () => calcular('km'));
document.getElementById('btnBellman').addEventListener('click', () => calcular('costo'));

document.getElementById('btnLimpiarRuta').addEventListener('click', () => { 
    if (mapa.animationId && mapa.animationId !== "animando") cancelAnimationFrame(mapa.animationId); 
    mapa.animationId = null;
    mapa.actx.clearRect(0, 0, 800, 600); 
    mapa.rutaEstatica = []; 
    document.getElementById('resBox').classList.add('hidden'); 
    mapa.dibujarBase(); 
});

document.getElementById('btnReset').addEventListener('click', async () => { 
    const res = await Swal.fire({
        title: '¿Reiniciar todo el mapa?',
        text: 'Se perderan todos los cambios de Sonora.',
        icon: 'warning',
        showCancelButton: true,
        confirmButtonColor: 'var(--danger)',
        confirmButtonText: 'Si, reiniciar',
        cancelButtonText: 'Cancelar'
    });
    if (res.isConfirmed) {
        localStorage.clear(); 
        modelo.iniciarValoresITSON(); 
        location.reload(); 
    }
});

refresh();