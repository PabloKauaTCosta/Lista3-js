function calcularBitcoin(btc, preco, investido) {
    let valorTotal = btc * preco;
    let resultado = {
        quantidadeBTC: btc,
        precoBTC: preco,
        valorTotal: valorTotal
    };

    if (investido) {
        resultado.lucro = valorTotal - investido;
        resultado.rentabilidade = (resultado.lucro / investido) * 100;
    };
    
    return resultado;
}

function calc() {
    let btc = Number(document.getElementById('btc').value);
    let preco = Number(document.getElementById('preco').value);
    let inv = Number(document.getElementById('investido').value) || 0;
    
    let res = calcularBitcoin(btc, preco, inv);
    
    let html = `BTC: ${res.quantidadeBTC}<br>` +
    `Preço: R$ ${res.precoBTC.toLocaleString()}<br>` +
    `Total: R$ ${res.valorTotal.toLocaleString()}`;
    
    if (inv) {
        html += `<br>Lucro: R$ ${res.lucro.toLocaleString()}<br>` +
        `Rentab: ${res.rentabilidade.toFixed(1)}%`;
    }
    
    document.getElementById('res').innerHTML = html;
}