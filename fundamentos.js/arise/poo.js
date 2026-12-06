/* (poo) programacion orientada a objetos

la poo es un paradigma de programacion que organiza el software en clases y objetos para modelar conceptos del mundo real este enfoque promueve la reutilizacion del codigo y mejor organizacion del software.
*/

// crear el objeto automovil

document.writeln(`creacíon de objeto automovil <br>`);
document.writeln(` <br> `);

var auto= {
    marca: `Toyota`,
    modelo: `Corolla`,
    color:`azul`,
    año: 2026,
    combustible: `gasolina`,
    tipo: `sedan`,
    raio: [`fm`,`mp4`,`usb`]
}

// acceso a las propiedades: se utiliza la notacion de punyo (Auto.marca) para acceder a las propiedades del objeto

document.writeln(`marca: ${auto.marca} <br>`);

document.writeln(`clase veiculo con objeto ferrari <br>`);
document.writeln(` <br> `);
class veiculos{
    marca= `Toyota`;
    modelo= `Corolla`;
    color=`azul`;
    año= 2026;
    combustible= `gasolina`;
    tipo= `sedan`;
    radio= [`fm`,`mp4`,`usb`];
    precio= `$67.000.000`;


//metodos
// representan accione o compottamientos
acelerar(){
    return `el ${this.marca} acelera de 0 a 100km/h en tan solo 3 segundos`;
}
frenar(){
    return `el ${this.marca} ${this.modelo} frena de 100 a 0km/h en tan solo 2.5 segundos`;
}
}

// crear un objeto en base a la clase vehiculos.
const mclaren = new veiculos();
//se declara una constante, luego la palabra reservada new que significa que esta creando una nueva instancia de tipo objeto y al colocar el nombre de la clase para este nuevo objeto tendra a disposicion los atributos y metodos de la clase previamente creada.

// mostrar las propiedades y metodos del objeto mclaren
document.writeln(`marca: ${mclaren.marca} <br>`);
document.writeln(`modelo: ${mclaren.modelo} <br>`);
document.writeln(`color: ${mclaren.color} <br>`);
document.writeln(`año: ${mclaren.año} <br>`);
document.writeln(`combustible: ${mclaren.combustible} <br>`);
document.writeln(`tipo: ${mclaren.tipo} <br>`);
document.writeln(`radio: ${mclaren.radio.join(', ')} <br>`);
document.writeln(`precio: ${mclaren.precio} <br>`);

document.writeln(` <br> `);

class animales{
    nombre= `mamba negra`;
    especie= `serpiente`;
    habitat= `selva`;
    color= `negro`;
    sonido= `sissssssss`;
    velocidad= `20km/h`;
    cazar(){
        return `la ${this.nombre} caza a sus presas con su veneno utilizando el entorno de la ${this.habitat} para camuflarse y acechar a sus presas`;
    }
    correr(){
        return `la ${this.nombre} corre en el suelo con gran velocidad en el habitad de ${this.habitat}`;
    }
    sonido(){
        return `la ${this.nombre} emite un sonido caracteristico de siseo`;
    }
}
const anaconda = new animales();

document.writeln(`clase de animales <br>`);
document.writeln(`nombre: ${anaconda.nombre} <br>`);
document.writeln(`especie: ${anaconda.especie} <br>`);
document.writeln(`habitat: ${anaconda.habitat} <br>`);
document.writeln(`color: ${anaconda.color} <br>`);
document.writeln(`sonido: ${anaconda.sonido} <br>`);
document.writeln(`velocidad: ${anaconda.velocidad} <br>`);

document.writeln(` <h2>${anaconda.nombre}</h2> `);
document.writeln(`especie: ${anaconda.especie} <br>`);
document.writeln(`habitat: ${anaconda.habitat} <br>`);
document.writeln(`velocidad: ${anaconda.velocidad} <br>`);
document.writeln(` <h3>${anaconda.cazar()}</h3> `);
document.writeln(` <h3>${anaconda.correr()}</h3> `);
document.writeln(` <br>------------------------------------------------------------------------------------------------------ <br> `);

//herencia subclase y metodos

class deportistas{
    constructor(nombre, apellido){
        this.nombre= nombre;
        this.apellido= apellido;
    }
}

class futbolistas extends deportistas{
    constructor(nombre, apellido, goles){
        super(nombre, apellido);
        this._goles= goles;
    }

get goles(){
    return this._goles;
}
set goles(nuevoGoles){
    this._goles= nuevoGoles;
    }
}

let futbolista2 = new futbolistas(`Lionel`, `Messi`, 6);
document.writeln(`nombre: ${futbolista2.nombre} <br>`);
document.writeln(`apellido: ${futbolista2.apellido} <br>`);
document.writeln(`goles: ${futbolista2.goles} <br>`); 