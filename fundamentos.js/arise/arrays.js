/* array o arreglos
un array es una estructura de datos que permite almacenar una coleccion ordenada de elementos ; estos elementos pueden ser cadenas de texto, valores numericos, booleanos, entre otros. igualmente podrían ser un conjunto de funciones que incluyen otros arrays
*/

// declaracion de un array vacio
let numeros = [];
// llenar un  array con elementos, cada elemento dentro del array sesepara por comas. 

numeros = [5,4,8,12,16,35,44,2];
document.writeln('elementos: ', numeros);
document.writeln("<br>");

Numeros = [5,10,15,20,25,30,25]
document.writeln('elementos: ', Numeros);
document.writeln('<br>');

//visualizar uno o alguno de los elementos del array según parametro indicado o indiceindicado
document.writeln('elementos discriminado: ', numeros[3]);
document.writeln("<br>");
document.writeln('elementos discriminado: ', numeros[0]);
document.writeln("<br>");


numeros[3] = 84
document.writeln('cambio de un elemento:', numeros)
document.writeln("<br>----------------------------------------------");
document.writeln("<br>");


//arraycon valores de tipo texto o string
let frutas = ['manzanas', 'peras','mandarinas','naranjas','kiwis']
document.writeln('diversas frutas: ', frutas);
document.writeln('<br>');

//metodos de los arrays

//ver la cantidad de elementos
document.writeln('cantidad de elementos del array de frutas: ', frutas.length);
document.writeln("<br>");
document.writeln('cantidad de elementos del array de numeros: ', Numeros.length);
document.writeln("<br>");
document.writeln("<br>----------------------------------------------");
document.writeln("<br>");

let abecedario = ['a','d','s','w','e','q','r','t','y','u','i','o','p','l','k']
document.writeln(abecedario)
document.writeln("<br>");
document.writeln(abecedario.sort())//organiza alfabeticamente las letras.
document.writeln("<br>");

//funcion reverse organiza elementos de forma alfavetica de forma inversa
document.writeln(abecedario.reverse())
document.writeln("<br>");

