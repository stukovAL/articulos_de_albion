function seleccionarArticulo(id) {
    var descripciones = {
        "articulo-dagas-dobles": {
            imagen: "dagasdobles.png",
            texto: "<b>Construcción:</b> Se forjan en el herrero usando lingotes de acero y empuñaduras de cuero.<br><b>Beneficios:</b> Alta velocidad de ataque y daño en corto alcance."
        },
        "articulo-consedemuertes": {
            imagen: "concedemuertes.png",
            texto: "<b>Construcción:</b> Fabricada con acero reforzado y runas mágicas.<br><b>Beneficios:</b> Aumenta el daño mágico y crítico."
        },
        "articulo-colmillo-infernal": {
            imagen: "colmillo.png",
            texto: "<b>Construcción:</b> Forjado en fuego infernal con materiales raros.<br><b>Beneficios:</b> Daño de fuego extra y reducción de defensa enemiga."
        },
        "articulo-daga": {
            imagen: "daga.png",
            texto: "<b>Construcción:</b> Simple daga forjada con acero común.<br><b>Beneficios:</b> Ligera y rápida, ideal para ataques sorpresa."
        },
        "articulo-patas-oso": {
            imagen: "patas.png",
            texto: "<b>Construcción:</b> Tallada en madera dura y acero.<br><b>Beneficios:</b> Buen balance entre daño y defensa."
        },
        "articulo-hacha": {
            imagen: "hacha.png",
            texto: "<b>Construcción:</b> Forjada con acero y cuero reforzado.<br><b>Beneficios:</b> Gran daño en área y buena durabilidad."
        },
        "articulo-alabarda": {
            imagen: "alabarda.png",
            texto: "<b>Construcción:</b> Combinación de acero y madera ligera.<br><b>Beneficios:</b> Alcance extendido y daño moderado."
        },
        "articulo-guadana": {
            imagen: "guadaña.png",
            texto: "<b>Construcción:</b> Forjada con acero negro y empuñadura especial.<br><b>Beneficios:</b> Daño cortante alto y efecto sangrado."
        },
        "articulo-escudo": {
            imagen: "escudo.png",
            texto: "<b>Construcción:</b> Madera reforzada con hierro.<br><b>Beneficios:</b> Aumenta defensa y bloqueo de ataques."
        },
        "articulo-muisark": {
            imagen: "muisak.png",
            texto: "<b>Construcción:</b> Forjado con minerales raros.<br><b>Beneficios:</b> Resistencia a daños mágicos."
        },
        "articulo-antorcha": {
            imagen: "antorcha.png",
            texto: "<b>Construcción:</b> Madera y aceite inflamable.<br><b>Beneficios:</b> Ilumina áreas oscuras y puede quemar enemigos."
        },
        "articulo-libro": {
            imagen: "libro.png",
            texto: "<b>Construcción:</b> Páginas encuadernadas y cubiertas resistentes.<br><b>Beneficios:</b> Aumenta el conocimiento y habilidades mágicas."
        }
    };

    var articulo = descripciones[id];
    if (articulo) {
        var ranura = document.getElementById("ranura-armadura");
        ranura.innerHTML = '<img src="' + articulo.imagen + '" width="70" height="70" alt="Imagen del objeto">';

        var descripcion = document.getElementById("descripcion-articulo");
        descripcion.innerHTML = articulo.texto;
    }
}
