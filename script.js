alert("Hola, este es mi primer JS")

function saludar() {
    alert("Hola, este es mi camino a ser FullStack");
}

// getElement --> busca elemento con la id -- innerText --> cambia el texto
function cambiarTexto() {
    document.getElementById("mensaje").innerText = "Ahora soy programador";

}

let numero = 0;

function sumar() {
    numero++;
    actualizarContador();
}

function restar() {
    numero--;
    actualizarContador();
}

function actualizarContador() {
    if (numero == 5) {
        document.getElementById("contador").innerText = numero + " Llegaste al 5!!";
    } else {
        document.getElementById("contador").innerText = numero;

    }
}

function cambiarColor(color) {
    document.body.style.backgroundColor = color;
}

function cambiarColorboton(color) {
    let botones = document.querySelectorAll(".boton");

    botones.forEach(function (boton) {
        boton.style.backgroundColor = color;
    });
}