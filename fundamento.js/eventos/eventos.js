/* eventos 
los eventos mas comunes son: click, mouseover, mouseout, keydown, keyup, submit, change, focus, blur, load, unload, resize, scroll, dblclick, contextmenu, dragstart, dragend, drop, etc...

los eventos son acciones que ocurren el en navegador, como hacer clic en un boton, mover el mouse sobre un elemento, presionar una tecla, cambia el valor de un campo de formurario, enviar un formurario, carfar una pagina,etc...
*/

//agregar un evento escuchar al presionar el boton con  id 1
let boton = document.getElementById("boton1");
boton.addEventListener("click", function() {
    alert("haz hecho click en el boton");
});

//agregar un evento escuchar al presionar el boton con  id 2
let botonazul = document.getElementById("boton2");
function mostrarmensaje() {
    alert("haz hecho click en el boton azul");
}botonazul.addEventListener("click", mostrarmensaje);

// agregar un evento al pasar el mouse sobre el titulo con id titulo
let pasarencima = document.getElementById("titulo");
function mostrarencima(){
    alert("haz pasado el mouse sobre el titulo");
}
pasarencima.addEventListener("mouseover", mostrarencima);