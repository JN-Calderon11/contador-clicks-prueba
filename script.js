
let numero = 0;
let contador = document.getElementById("contador");


function actualizarColor(){
    if(numero < 10){
        contador.style.color = "black";
    }else{
        contador.style.color = "red";
    }
}

function sumar(){
    numero++;
    contador.innerText = numero;
    actualizarColor();
}

function restar(){
    numero--;
    contador.innerText = numero;
    actualizarColor();
}

function reiniciar(){
    numero = 0;
    contador.innerText = numero;
    contador.style.color = "black";
}
