async function obtenerContenido() {
    console.log("iniciando a obtener contenido...")

    let datosGasolina = null;
    try {
        const res = await fetch("https://api.datos.gob.mx/v1/precio.gasolina.publico")
        if (!res.ok){throw new Error(`HTTP: ${res.status}`);
            datosGasolina = await res.json();
        }
    }catch(error){
        console.warn("gasolina no disponible:", error.message)
    }

    console.log("codigo intermedio");

    let datosDollar = null;
    try{
        const res= await  fetch("https://open.er-api.com/v6/latest/USD");
        if (!res.ok) throw new Error (`HTTP: ${res.status}`);
        datosDollar= await res.json();
    } catch (error){
        console.warn("dolar no disponible:", error.message);
    }
    console.log("codigo final")
    console.log("datos gasolina:", datosGasolina)
    console.log("datos del dolar:", datosDollar)
}

obtenerContenido();
console.log("codigo final del script")