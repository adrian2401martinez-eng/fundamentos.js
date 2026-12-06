/* condicional switch case 

el switch es una estructura de contro utilizada para tomar deciciones basadas en el valorde una expresión.
es util cuando se desea comparar un mismo valor con multiples casos posibles y ejecutar un bloque de codigo según el caso que coincida.
*/

let valor; 
valor = parseInt(prompt('ingrese un numero del 1 al 3'));

switch (valor) {
    case 1:
        document.writeln('usted ingreso el numero:', valor);
        break;

    case 2:
        document.writeln('usted ingreso el numero:', valor);
        break;
    case 3:
        document.writeln('usted ingreso el numero:', valor);
        break;
    case 67:
        document.writeln('SIX SEVEEEEN67');
        break;
    default:
        document.writeln('el numero esta fuera del rango o no es un numero permitido');
        break;
}
document.writeln('<br>');

let color;
color = prompt('ingrese un color: rojo, azul o verde');
switch (color) {
    case 'rojo':
        document.writeln('usted ingreso el color:', color);
        break;

    case 'azul':
        document.writeln('usted ingreso el color:', color);
        break;
    case 'verde':
        document.writeln('usted ingreso el color:', color);
        break;
    default:
        document.writeln('el color ingresado no es valido');
        break;
}