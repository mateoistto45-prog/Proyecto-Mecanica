let graficaPosicion;
let graficaVelocidad;

function simular() {
    const x0 = parseFloat(document.getElementById("x0").value);
    const v0 = parseFloat(document.getElementById("v0").value);
    const a = parseFloat(document.getElementById("a").value);
    const t = parseFloat(document.getElementById("t").value);


    const x = x0 + v0 * t + 0.5 * a * t * t;
    const v = v0 + a * t;

    document.getElementById("res-x").innerText = x.toFixed(2) + " m";
    document.getElementById("res-v").innerText = v.toFixed(2) + " m/s";

    animar(v0, a, t);
    generarGraficas(x0, v0, a, t);
}
function animar(v0, a, tTotal) {
    const objeto = document.getElementById("objeto");
    const escena = document.getElementById("escena");

    let tiempo = 0;
    let pixel = 0;

    const escala = 50; 

    objeto.style.left = "0px";

    const intervalo = setInterval(() => {
        tiempo += 0.02;

        const x = v0 * tiempo + 0.5 * a * tiempo * tiempo;
        pixel = x * escala;

        if (pixel >= escena.clientWidth - 30 || tiempo >= tTotal) {
            clearInterval(intervalo);
        } else {
            objeto.style.left = pixel + "px";
        }

    }, 20);
}
function generarGraficas(x0, v0, a, tTotal) {

   
    const tiempos = [];
    const posiciones = [];
    const velocidades = [];

    const dt = 0.1;

    for (let t = 0; t <= tTotal; t += dt) {
        tiempos.push(t.toFixed(1));

        const x = x0 + v0 * t + 0.5 * a * t * t;
        posiciones.push(x.toFixed(2));

        const v = v0 + a * t;
        velocidades.push(v.toFixed(2));
    }


    if (graficaPosicion) graficaPosicion.destroy();
    if (graficaVelocidad) graficaVelocidad.destroy();

    graficaPosicion = new Chart(document.getElementById("graficaPos"), {
        type: "line",
        data: {
            labels: tiempos,
            datasets: [{
                label: "Posición (m)",
                data: posiciones,
                borderWidth: 2,
                borderColor: "blue",
                fill: false,
                tension: 0.2
            }]
        }
    });

    graficaVelocidad = new Chart(document.getElementById("graficaVel"), {
        type: "line",
        data: {
            labels: tiempos,
            datasets: [{
                label: "Velocidad (m/s)",
                data: velocidades,
                borderWidth: 2,
                borderColor: "red",
                fill: false,
                tension: 0.2
            }]
        }
    });
}
