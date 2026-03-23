function calcularMRU(posicao, velocidade, tempo) {
    let posicaoFinal = posicao + velocidade * tempo;
    let distanciaPercorrida = velocidade * tempo;
    
    return {
        posicaoInicial: posicao,
        velocidade: velocidade,
        tempo: tempo,
        posicaoFinal: posicaoFinal,
        distanciaPercorrida: distanciaPercorrida
    };
};

function calculoFinal() {
    let posicao = Number(document.getElementById('posicao').value);
    let velocidade = Number(document.getElementById('velocidade').value);
    let tempo = Number(document.getElementById('tempo').value);
    
    let resultadoFinal = calcularMRU(posicao, velocidade, tempo);
    
    document.getElementById('resultadoFinal').innerHTML = 
    `Posição inicial: ${resultadoFinal.posicaoInicial}<br>` +
    `Velocidade: ${resultadoFinal.velocidade}<br>` +
    `Tempo: ${resultadoFinal.tempo}<br>` +
    `Posição final: ${resultadoFinal.posicaoFinal}<br>` +
    `Distância: ${resultadoFinal.distanciaPercorrida}`;
};