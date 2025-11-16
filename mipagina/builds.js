var datosArticulos = {
    'arma-piromante-1': { nombre: 'Bastón de Fuego', tipo: 'arma', costo: 120000, poder: 1050, imagen: 'T6_MAIN_FIRESTAFF@0.png', descripcion: 'Un bastón de magia de fuego que inflige daño masivo por quemaduras.' },
    'arma-piromante-2': { nombre: 'Gran Bastón de Fuego', tipo: 'arma', costo: 210000, poder: 1280, imagen: 'T6_2H_FIRESTAFF@0.png', descripcion: 'Una versión mejorada del Bastón de Fuego, con mayor alcance y poder.' },
    'arma-arcana-1': { nombre: 'Bastón Arcano', tipo: 'arma', costo: 150000, poder: 1100, imagen: 'T6_MAIN_ARCANESTAFF@0.png', descripcion: 'Canaliza la energía mágica para debilitar a los enemigos.' },
    'arma-arcana-2': { nombre: 'Locus Malevolente', tipo: 'arma', costo: 250000, poder: 1350, imagen: 'locusmalevolente.png', descripcion: 'Un orbe oscuro capaz de drenar la vida de los oponentes.' },
    'armadura-mago-1': { nombre: 'Túnica de Mago', tipo: 'armadura', costo: 55000, poder: 750, imagen: 'T6_ARMOR_CLOTH_SET3.png', descripcion: 'Túnica ligera que aumenta la regeneración de maná.' },
    'armadura-mago-2': { nombre: 'Capucha de Mago', tipo: 'casco', costo: 45000, poder: 650, imagen: 'capuchademago.png', descripcion: 'Capucha mágica que otorga bonificaciones a la energía total.' },
    'armadura-cazador-1': { nombre: 'Chaqueta de Cazador', tipo: 'armadura', costo: 45000, poder: 600, imagen: 'chaquetadecazador.png', descripcion: 'Chaqueta flexible para cazadores, ideal para moverse rápido.' },
    'armadura-cazador-2': { nombre: 'Botas de Cazador', tipo: 'botas', costo: 25000, poder: 450, imagen: 'T6_SHOES_LEATHER_SET2.png', descripcion: 'Botas cómodas que mejoran la velocidad de movimiento.' }
};

var articulosSeleccionados = {};

function seleccionarArticulo(idArticulo) {
    var articulo = datosArticulos[idArticulo];
    if (articulo) {
        var ranuraDestino = document.getElementById('ranura-' + articulo.tipo);
        if (ranuraDestino) {
            articulosSeleccionados[articulo.tipo] = articulo;
            ranuraDestino.style.backgroundImage = 'url(' + articulo.imagen + ')';
            ranuraDestino.style.border = '2px solid gold';
        }
    }
    actualizarTotales();
}

function mostrarDetalles(tipoArticulo) {
    var articulo = articulosSeleccionados[tipoArticulo];
    var panelDetalle = document.getElementById('detallearticulo');
    if (articulo) {
        panelDetalle.innerHTML = '<h3>' + articulo.nombre + '</h3>' +
            '<img src="' + articulo.imagen + '" alt="' + articulo.nombre + '" class="imagen-detalle">' +
            '<p><strong>Costo:</strong> ' + articulo.costo + '</p>' +
            '<p><strong>Poder:</strong> ' + articulo.poder + '</p>' +
            '<p><strong>Descripción:</strong> ' + articulo.descripcion + '</p>';
    } else {
        panelDetalle.innerHTML = '<h3>Detalles del Artículo</h3><p>Haz clic en un artículo del inventario para ver sus detalles aquí.</p>';
    }
}

function actualizarTotales() {
    var costoTotal = 0;
    var poderTotal = 0;
    if (articulosSeleccionados['arma']) { costoTotal += articulosSeleccionados['arma'].costo; poderTotal += articulosSeleccionados['arma'].poder; }
    if (articulosSeleccionados['casco']) { costoTotal += articulosSeleccionados['casco'].costo; poderTotal += articulosSeleccionados['casco'].poder; }
    if (articulosSeleccionados['armadura']) { costoTotal += articulosSeleccionados['armadura'].costo; poderTotal += articulosSeleccionados['armadura'].poder; }
    if (articulosSeleccionados['botas']) { costoTotal += articulosSeleccionados['botas'].costo; poderTotal += articulosSeleccionados['botas'].poder; }
    if (articulosSeleccionados['capa']) { costoTotal += articulosSeleccionados['capa'].costo; poderTotal += articulosSeleccionados['capa'].poder; }
    if (articulosSeleccionados['mano-secundaria']) { costoTotal += articulosSeleccionados['mano-secundaria'].costo; poderTotal += articulosSeleccionados['mano-secundaria'].poder; }
    if (articulosSeleccionados['pocion']) { costoTotal += articulosSeleccionados['pocion'].costo; poderTotal += articulosSeleccionados['pocion'].poder; }
    if (articulosSeleccionados['comida']) { costoTotal += articulosSeleccionados['comida'].costo; poderTotal += articulosSeleccionados['comida'].poder; }
    if (articulosSeleccionados['montura']) { costoTotal += articulosSeleccionados['montura'].costo; poderTotal += articulosSeleccionados['montura'].poder; }

    document.getElementById('costo-total').innerHTML = costoTotal;
    document.getElementById('poder-total').innerHTML = poderTotal;

    var mensajePoder = document.getElementById('mensaje-poder');
    if (poderTotal > 2500) {
        mensajePoder.innerHTML = '¡Este set es muy poderoso!';
    } else {
        mensajePoder.innerHTML = 'Este set es para principiantes.';
    }
}

actualizarTotales();
