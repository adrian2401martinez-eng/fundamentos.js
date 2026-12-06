const inputprimero = document.getElementById ("celsius")
const cajaresultado = document.getElementById("resultado")

function calcular () {
if  (inputprimero.value=== "" )
    {cajaresultado.textContent= "escribe la temperatura";
        return; 
    }

    const temperaturaC = Number(inputprimero.value)

    const temperaturaf = (temperaturaC * 1.8)+32

    cajaresultado.innerHTML =
    "grados farenheit: <b>" + temperaturaf + "</b>"
}

inputprimero.addEventListener("input", calcular)