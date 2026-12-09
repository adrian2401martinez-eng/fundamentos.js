//proesas
//una promesa puede tener 3 estados
//pendiente:la operacion aun no se a completado
//cumplida:la operacion se comleto con exito
//rechazada:la operacion fallo

//crea una nueva promeza
let mipromesa = new Promise((resolve, reject) => {
    setTimeout(function(){
        let error = false;
        if(!error) {
            resolve("¡la operacion fue exitosa!")
        }else{
            resolve("hubo un error en la operacion")
        }
    },3000);
})


mipromesa
    .then(function(mensaje){
        console.log(mensaje);
    })
    .catch(function(error){
        console.error(error);
    })