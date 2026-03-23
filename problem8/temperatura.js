function converterTemperatura(valor, tipo) {
    let resultado;
    if (tipo === "CtoK") {
        resultado = valor + 273.15;
    } else {
        resultado = valor - 273.15;
    };
    
    return {
        valorOriginal: valor,
        tipo: tipo,
        resultado: resultado
    };
};

function calc() {
    let temp = Number(document.getElementById('temp').value);
    let tipo = document.getElementById('tipo').value;
    
    let res = converterTemperatura(temp, tipo);
    
    let html = tipo === "CtoK" ? 
    `${res.valorOriginal}°C = ${res.resultado.toFixed(2)} K` :
    `${res.valorOriginal} K = ${res.resultado.toFixed(2)}°C`;
    
    document.getElementById('resultadoFinal').innerHTML = html;
};