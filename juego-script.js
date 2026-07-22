// --- VARIABLES DE ESTADO DEL JUEGO ---
let preguntasSeleccionadas = []; 
let indicePreguntaActual = 0;
let contadorAciertos = 0;
let contadorFallos = 0;
let segundosTranscurridos = 0;
let intervaloCronometro;
const TOTAL_PREGUNTAS = 50; // Configurado exactamente a 50 preguntas

// --- ELEMENTOS DEL HTML CAPTURADOS ---
const txtCronometro = document.getElementById("cronometro");
const txtAciertos = document.getElementById("aciertos");
const txtFallos = document.getElementById("fallos");
const txtNumPregunta = document.getElementById("num-pregunta");
const txtEnunciado = document.getElementById("enunciado-pregunta");
const inputRespuesta = document.getElementById("respuesta-usuario");
const btnEnviar = document.getElementById("btn-enviar");
const zonaJuego = document.getElementById("zona-juego");
const zonaResultados = document.getElementById("zona-resultados");

// --- FUNCIÓN MATEMÁTICA UTILITARIA ---
function obtenerNumeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

// --- GENERADOR AUTOMÁTICO DE PREGUNTAS (50 PREGUNTAS / ÁGILES / SOLO RAÍCES CUADRADAS) ---
function crearPreguntaAleatoria() {
    const tipoOperacion = obtenerNumeroAleatorio(0, 5);
    const formato = obtenerNumeroAleatorio(0, 1); // 0 = Operación directa, 1 = Enunciado sencillo

    let textoPregunta = "";
    let respuestaCorrecta = 0;

    switch (tipoOperacion) {
        case 0: // --- SUMA Y PERÍMETROS ---
            if (formato === 0) {
                const s1 = obtenerNumeroAleatorio(40, 250);
                const s2 = obtenerNumeroAleatorio(30, 200);
                respuestaCorrecta = s1 + s2;
                textoPregunta = `¿Cuál es el resultado de sumar: ${s1} + ${s2}?`;
            } else {
                const l1 = obtenerNumeroAleatorio(4, 12);
                const l2 = obtenerNumeroAleatorio(5, 15);
                const l3 = obtenerNumeroAleatorio(6, 18);
                respuestaCorrecta = l1 + l2 + l3;
                textoPregunta = `Calcula el perímetro de un triángulo cuyos lados miden ${l1} cm, ${l2} cm y ${l3} cm.`;
            }
            break;

        case 1: // --- RESTA Y LADO FALTANTE ---
            if (formato === 0) {
                const r1 = obtenerNumeroAleatorio(150, 500);
                const r2 = obtenerNumeroAleatorio(40, 220);
                respuestaCorrecta = r1 - r2;
                textoPregunta = `Resuelve la diferencia: ${r1} - ${r2}`;
            } else {
                const l1 = obtenerNumeroAleatorio(8, 15);
                const l2 = obtenerNumeroAleatorio(10, 20);
                const l3Faltante = obtenerNumeroAleatorio(5, 15);
                const perimetroTotal = l1 + l2 + l3Faltante;
                
                respuestaCorrecta = l3Faltante;
                textoPregunta = `Un triángulo tiene un perímetro de ${perimetroTotal} cm. Si dos de sus lados suman ${l1 + l2} cm, ¿cuánto mide el tercer lado?`;
            }
            break;

        case 2: // --- MULTIPLICACIÓN Y ÁREAS ---
            if (formato === 0) {
                const m1 = obtenerNumeroAleatorio(8, 20);
                const m2 = obtenerNumeroAleatorio(4, 12);
                respuestaCorrecta = m1 * m2;
                textoPregunta = `Calcula el producto de: ${m1} × ${m2}`;
            } else {
                const base = obtenerNumeroAleatorio(5, 15);
                const altura = obtenerNumeroAleatorio(3, 10);
                respuestaCorrecta = base * altura;
                textoPregunta = `¿Cuál es el área de un rectángulo con base de ${base} cm y altura de ${altura} cm?`;
            }
            break;

        case 3: // --- DIVISIÓN Y BASES/ALTURAS ---
            const baseOAltura = obtenerNumeroAleatorio(4, 12);
            const dimensionBuscada = obtenerNumeroAleatorio(5, 15);
            const areaTotal = baseOAltura * dimensionBuscada;
            respuestaCorrecta = dimensionBuscada;

            if (formato === 0) {
                textoPregunta = `Calcula el cociente exacto de: ${areaTotal} ÷ ${baseOAltura}`;
            } else {
                textoPregunta = `Un rectángulo tiene un área de ${areaTotal} cm² y su base mide ${baseOAltura} cm. ¿Cuánto mide su altura?`;
            }
            break;

        case 4: // --- POTENCIACIÓN / ÁREAS Y VOLÚMENES ---
            if (formato === 0) {
                const basesMentales = [2, 3, 4, 5, 10, 12];
                const base = basesMentales[obtenerNumeroAleatorio(0, basesMentales.length - 1)];
                let exp = 2;

                if (base === 2) exp = obtenerNumeroAleatorio(3, 6); // 2^3 a 2^6
                else if (base === 3) exp = obtenerNumeroAleatorio(2, 4); // 3^2 a 3^4
                else if (base === 4 || base === 5) exp = obtenerNumeroAleatorio(2, 3);
                else exp = 2; // 10^2, 12^2

                respuestaCorrecta = Math.pow(base, exp);
                textoPregunta = `Resuelve la potencia: ${base}^${exp}`;
            } else {
                const esVolumen = obtenerNumeroAleatorio(0, 1);
                if (esVolumen === 0) {
                    const lado = obtenerNumeroAleatorio(4, 12);
                    respuestaCorrecta = Math.pow(lado, 2);
                    textoPregunta = `¿Cuál es el área en cm² de un cuadrado cuyo lado mide ${lado} cm?`;
                } else {
                    const arista = obtenerNumeroAleatorio(2, 5);
                    respuestaCorrecta = Math.pow(arista, 3);
                    textoPregunta = `Calcula el volumen en cm³ de un cubo cuyas aristas miden ${arista} cm.`;
                }
            }
            break;

        case 5: // --- RADICACIÓN (ÚNICAMENTE RAÍCES CUADRADAS) ---
            if (formato === 0) {
                const raicesCuadradas = [16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225, 256, 400, 625, 900];
                const radicando = raicesCuadradas[obtenerNumeroAleatorio(0, raicesCuadradas.length - 1)];
                respuestaCorrecta = Math.sqrt(radicando);
                textoPregunta = `Calcula la raíz cuadrada exacta: √${radicando}`;
            } else {
                const ternasPitagoricas = [
                    { a: 3, b: 4, c: 5 },
                    { a: 6, b: 8, c: 10 },
                    { a: 5, b: 12, c: 13 },
                    { a: 9, b: 12, c: 15 }
                ];
                const terna = ternasPitagoricas[obtenerNumeroAleatorio(0, ternasPitagoricas.length - 1)];
                respuestaCorrecta = terna.c;
                textoPregunta = `Un triángulo rectángulo tiene catetos de a = ${terna.a} cm y b = ${terna.b} cm. Halla la hipotenusa.`;
            }
            break;

        default:
            break;
    }

    return { texto: textoPregunta, respuesta: respuestaCorrecta };
}

// --- CONTROLADORES DE JUEGO ---

function prepararPartida() {
    preguntasSeleccionadas = [];
    for (let i = 0; i < TOTAL_PREGUNTAS; i++) {
        preguntasSeleccionadas.push(crearPreguntaAleatoria());
    }
}

function iniciarCronometro() {
    intervaloCronometro = setInterval(function() {
        segundosTranscurridos++;
        let minutos = Math.floor(segundosTranscurridos / 60);
        let segundos = segundosTranscurridos % 60;
        
        let minTexto = minutos < 10 ? "0" + minutos : minutos;
        let segTexto = segundos < 10 ? "0" + segundos : segundos;
        
        txtCronometro.innerText = minTexto + ":" + segTexto;
    }, 1000);
}

function mostrarPregunta() {
    if (indicePreguntaActual < TOTAL_PREGUNTAS) {
        txtNumPregunta.innerText = indicePreguntaActual + 1;
        txtEnunciado.innerText = preguntasSeleccionadas[indicePreguntaActual].texto;
        inputRespuesta.value = "";
        inputRespuesta.focus();
    } else {
        finalizarJuego();
    }
}

function verificarRespuesta() {
    const respuestaUsuario = parseInt(inputRespuesta.value);
    
    if (isNaN(respuestaUsuario)) {
        alert("Por favor, escribe un resultado entero válido.");
        return;
    }

    const respuestaCorrecta = preguntasSeleccionadas[indicePreguntaActual].respuesta;

    if (respuestaUsuario === respuestaCorrecta) {
        contadorAciertos++;
        txtAciertos.innerText = contadorAciertos;
    } else {
        contadorFallos++;
        txtFallos.innerText = contadorFallos;
    }

    indicePreguntaActual++;
    mostrarPregunta();
}

function finalizarJuego() {
    clearInterval(intervaloCronometro);
    zonaJuego.classList.add("oculto");
    zonaResultados.classList.remove("oculto");

    document.getElementById("total-aciertos").innerText = contadorAciertos;
    document.getElementById("total-fallos").innerText = contadorFallos;
    document.getElementById("total-tiempo").innerText = txtCronometro.innerText;
}

// --- DISPARADORES DE EVENTOS ---

btnEnviar.addEventListener("click", verificarRespuesta);

inputRespuesta.addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        verificarRespuesta();
    }
});

document.addEventListener("DOMContentLoaded", function() {
    prepararPartida();
    iniciarCronometro();
    mostrarPregunta();
});