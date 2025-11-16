var diccionario = {
  gank: {
    descripcion: "Ataque sorpresa a otro jugador, normalmente en grupo.",
    imagen: "hq720.jpg"
  },
  zerg: {
    descripcion: "Grupo grande de jugadores que se mueve como unidad, generalmente en zonas negras.",
    imagen: "46b4a28f127ff2c6b4f60891379575cabfab744f.jpeg"
  },
  blob: {
    descripcion: "Círculo en el minimapa que indica la presencia de varios jugadores juntos.",
    imagen: "blob.png"
  },
  fama: {
    descripcion: "Puntos de experiencia para subir habilidades y maestrías.",
    imagen: "maxresdefault.jpg"
  },
  cds: {
    descripcion: "Abreviatura de Corrupted Dungeons (Mazmorras Corruptas).",
    imagen: "300px-Corrupted_Dungeon_Entrance.png"
  },
  bzb: {
    descripcion: "Black Zone Battle, batallas en zonas negras con alto riesgo.",
    imagen: "hq720 (1).jpg"
  },
  foco: {
    descripcion: "Puntos usados para obtener ventajas al craftear o recolectar.",
    imagen: "foco.jpg"
  },
  mercante: {
    descripcion: "Jugador dedicado a comprar barato y vender caro en el mercado.",
    imagen: "mercante.jpeg"
  },
  recolector: {
    descripcion: "Jugador que se enfoca en recolectar recursos en el mundo abierto.",
    imagen: "recolector.jpg"
  },
  avalonianos: {
    descripcion: "Mobs especiales que se encuentran en Roads y otras zonas, muy poderosos.",
    imagen: "avalonianos.jpeg"
  },
  faccion: {
    descripcion: "Sistema PvP basado en ciudades, donde eliges una y luchas por ella.",
    imagen: "faccion.jpg"
  }
};

var titulo = document.getElementById("titulo");
var descripcion = document.getElementById("descripcion");
var imagen = document.getElementById("imagen");

function mostrarDescripcion(palabra) {
  titulo.innerHTML = palabra;
  descripcion.innerHTML = diccionario[palabra].descripcion;
  if (diccionario[palabra].imagen) {
    imagen.src = diccionario[palabra].imagen;
  } else {
    imagen.src = "";
  }
}


