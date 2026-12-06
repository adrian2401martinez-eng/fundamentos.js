/*
eventos de teclado: keydown, keyup, keypress
cada tecla tiene asignado un codigo ASCCII, que es un numero que representa a cada tecla, por ejemplo la tecla "a" tiene el codigo 65, la tecla "b" tiene el codigo 66, etc.
*/

let texto1 = document.getElementById("mitexto");

function vernumero(event){
    if(event.keycode < 48 || event.keycode > 57){
    //propiedad obsoleta, no se recomienda su uso, pero funciona en todos los navegadores
    event.preventDefault();
    };
};

texto1.addEventListener("keydown", vernumero);

//el caracter es un numero, pero es imprimible, se previene su entrada con preventDefault

let numeros = document.getElementById("mynumber");
function verificarnumero(event){
    const regex= /^[0-9]+$/;
    if(!regex.test(event.key) && event.key.length === 1){
        event.preventDefault();
    }
}

//funcion valirdar campos numericos, permite borrar y mover el cursor con las flechas
numeros.addEventListener("keydown", verificarnumero);

let documentoNuip = document.getElementById("identificacion");
function validarnuip(event){
    const teclaspermitidas = ["Backspace", "ArrowLeft", "ArrowRight", "Delete", "Tab"];
    if ((event.key < "0" || event.key > "9") && !teclaspermitidas.includes(event.key)) {
        event.preventDefault();
    } 
}
documentoNuip.addEventListener("keydown", validarnuip);


//funcion para verificar las teclas que orpimio el ususario
documentoNuip.addEventListener("keyup", function(event){
    console.log("Tecla oprimida: ", event.target.value);
    //
})

documentoNuip.addEventListener("keypress", function(event){
    console.log("Caracter ingresado por el usuqario: ", event.key );
//
});

//funciones para capturas las teclas pulsadas por el ususario
let textarea=document.getElementById("catchkey");
let textuser= "";
let readOnlyArea = document.getElementById("readkey");

function Validartexto(event)  {
    const regex = /^[a-zA-Z\s]+$/; // Permite letras, números, espacios y algunos signos de puntuación
    const teclaspermitidas = ["Backspace", "ArrowLeft", "ArrowRight", "Delete", "Tab", "Enter"];

    //bloquea la entrada de caracteres que no sean letras,  espacios o teclas permitidas
    if (!regex.test(event.key) && !teclaspermitidas.includes(event.key)) {
        event.preventDefault();
    }
}

//escucha el evento keydown para capturar las teclas pulsadas
textarea.addEventListener("keydown", Validartexto);

textarea.addEventListener("keyup", function(event){
    textuser = event.target.value;
    console.log("texto ingresado por el ususario: ", event.key );
    readOnlyArea.value = textuser;
});

//
textarea.addEventListener("keypress", function(event){
console.log("Caracter ingresado por el ususario: ", event.key );
});  