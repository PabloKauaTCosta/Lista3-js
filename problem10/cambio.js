function calcularCambio(valor, taxaAtual, taxaCompra) {
    let valorEmReais = valor * taxaAtual;
    let resultado = {
        valorEstrangeiro: valor,
        taxaAtual: taxaAtual,
        valorEmReais: valorEmReais
    };

    if (taxaCompra) {
        let valorCompra = valor * taxaCompra;
        resultado.lucro = valorEmReais - valorCompra;
        resultado.rentabilidade = (resultado.lucro / valorCompra) * 100;
    };
    
    return resultado;
};

function calc() {
    let v = Number(document.getElementById('valor').value);
    let ta = Number(document.getElementById('taxaAtual').value);
    let tc = Number(document.getElementById('taxaCompra').value) || 0;
    
    let res = calcularCambio(v, ta, tc);
    
    let html = `Valor: ${res.valorEstrangeiro}<br>` +
    `Taxa atual: R$ ${res.taxaAtual}<br>` +
    `Em reais: R$ ${res.valorEmReais.toLocaleString()}`;
    
    if (tc) {
        html += `<br>Lucro: R$ ${res.lucro.toLocaleString()}<br>` +
        `Rentab: ${res.rentabilidade.toFixed(1)}%`;
    };
    
    document.getElementById('res').innerHTML = html;
};