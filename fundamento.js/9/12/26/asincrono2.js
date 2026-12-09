//funcion avanzar fila que simula el avance de una fila de espera
function avanzarfila(callback0){
    //set timeout simula un retrazo de 3 segundos antes de ejecutar la funcion de callback
    settimeout(function(){
        console.log("tu turno ha llegado");//imprime el mensaje al usuario
        callback0();//se ejecuta la funcion de callback propocionada despues del retraso
    },3000);// tiempo de espera de 3 seg
}

//funcion llamada
function llamada(){
    console.log("reclama tu pedido");
}

console.log("toma tu turno")

avanzarfila(llamada);//llama a la funcion "avanzarfila" pasando "llamada" como ballback

console.log("compraste un cafe");// imprime un mensaje indicando que se ha comprado un cafe