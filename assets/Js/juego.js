let deck = [];
const tipos = ["C", "D", "H", "S"];
const especiales = ["A", "J", "Q", "K"];
let puntosJugador = 0;
let puntosComputadora = 0;

function crearDeck() {
    deck = [];
    for (let i = 2; i <= 10; i++) {
        for (let tipo of tipos) {
            deck.push(i + tipo);
        }
    }
    for (let tipo of tipos) {
        for (let esp of especiales) {
            deck.push(esp + tipo);
        }
    }
    return deck;
}

function mezclarDeck() {
    deck = _.shuffle(deck);
}

function renderCarta(carta, elementoId) {
    if (!carta) return;
    const cont = document.getElementById(elementoId);
    // crear imagen
    const img = document.createElement('img');
    img.src = `assets/Img/cartas/${carta}.png`;
    img.className = 'carta';
    // contenedor
    const wrapper = document.createElement('div');
    wrapper.className = 'carta-wrapper';
    wrapper.appendChild(img);
    // posicionar según cantidad de cartas (superposición)
    const numCartas = cont.children.length;
    wrapper.style.marginLeft = (numCartas * 60) + 'px';
    cont.appendChild(wrapper);
}

function clearCartas() {
    document.getElementById('jugador-cartas').innerHTML = '';
    document.getElementById('computadora-cartas').innerHTML = '';
}

function repartirCartasIniciales() {
    // 2 cartas al jugador
    for (let i = 0; i < 2; i++) {
        if (!deck.length) break;
        const carta = deck.pop();
        const valor = valorCarta(carta);
        renderCarta(carta, 'jugador-cartas');
        actualizarPuntajeJugador(valor);
    }
    // 2 cartas a la computadora
    for (let i = 0; i < 2; i++) {
        if (!deck.length) break;
        const carta = deck.pop();
        const valor = valorCarta(carta);
        renderCarta(carta, 'computadora-cartas');
        actualizarPuntajeComputadora(valor);
    }
}

function valorCarta(carta) {
    const valor = carta.substring(0, carta.length - 1);
    if (isNaN(valor)) {
        return valor === "A" ? 11 : 10;
    }
    return parseInt(valor);
}

function actualizarPuntajeJugador(valor) {
    puntosJugador += valor;
    document.getElementById("puntajeJugador").innerText = puntosJugador;
}

function actualizarPuntajeComputadora(valor) {
    puntosComputadora += valor;
    document.getElementById("puntajeComputadora").innerText = puntosComputadora;
}

function reiniciarJuego() {
    crearDeck();
    mezclarDeck();
    puntosJugador = 0;
    puntosComputadora = 0;
    clearCartas();
    document.getElementById("puntajeJugador").innerText = puntosJugador;
    document.getElementById("puntajeComputadora").innerText = puntosComputadora;
    repartirCartasIniciales();
}

function terminarJuego(mensaje) {
    setTimeout(() => {
        alert(mensaje);
        reiniciarJuego();
    }, 0);
}

function pedirCarta() {
    if (!deck.length) {
        alert("Mazo vacío, inicia un nuevo juego");
        return;
    }
    const carta = deck.pop();
    const valor = valorCarta(carta);
    renderCarta(carta, 'jugador-cartas');
    actualizarPuntajeJugador(valor);
    if (puntosJugador > 21) {
        terminarJuego("Perdiste, te pasaste de 21");
    } else if (puntosJugador === 21) {
        terminarJuego("Ganaste, tienes 21");
    }
}

const btnPedir = document.getElementById("btnPedir");
btnPedir.addEventListener("click", pedirCarta);

const btnNuevoJuego = document.getElementById("btnNuevoJuego");
btnNuevoJuego.addEventListener("click", reiniciarJuego);

const btnDetenerJuego = document.getElementById("btnDetener");
btnDetenerJuego.addEventListener("click", () => {
    while (puntosComputadora < puntosJugador && puntosJugador <= 21) {
        if (!deck.length) break;
        const carta = deck.pop();
        renderCarta(carta, 'computadora-cartas');
        actualizarPuntajeComputadora(valorCarta(carta));
    }

    if (puntosComputadora > 21) {
        terminarJuego("Ganaste, la computadora se pasó de 21");
    } else if (puntosComputadora > puntosJugador && puntosComputadora <= 21) {
        terminarJuego("Perdiste, la computadora tiene más puntos");
    } else if (puntosComputadora === puntosJugador) {
        terminarJuego("Empate, nadie gana");
    } else {
        terminarJuego("Ganaste, tienes más puntos que la computadora");
    }
});

reiniciarJuego();
