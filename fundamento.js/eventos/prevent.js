/*
target prevent deafault

event.target
event.currentTarget
event.preventDefault()
*/

let boton = document.getElementById("boton1");
function mostrarMensaje(event){
    alert(event.target);
    // event.target es el elemento que disparo el evento, en este caso el boton
}
boton.addEventListener("click", mostrarMensaje);
//el mensaje de alerta mostrara el elemento que disparo el evento, en este caso el boton
//elmensaje mostara algo como : [object HTMLButtonElement]

let div = document.getElementById("divBtn2");
function readMenssage(e){//recibe el evento como parametro
alert(e.currentTarget);//utiliza el parametro del evento para acceder a currentTarget
//event.currentTarget es el elemento que tiene el listener, en este caso el div
}
div.addEventListener("click", readMenssage);
// el mensaje de alerta mostrara el elemento que tiene el listener, en este caso el div
// el mensaje mostrara algo como : [object HTMLDivElement]

let enlace= document.getElementById("link");
function blocklink(event){
    event.preventDefault();
//evita que se ejecute la accion predeterminada, que es redirigir a google
    alert("el enlace ha sido bloqueado, no se redirigira a google");
}
enlace.addEventListener("click", blocklink);
//al dar click al enlace, se mostrara un mensaje de alerta indicanco que el enlace ha sido bloqueado y no se redirigira a google