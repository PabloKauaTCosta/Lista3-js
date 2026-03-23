function calcularGorjeta(conta, percentual, pessoas) {
    let valorGorjeta = conta * percentual / 100;
    let total = conta + valorGorjeta;
    let porPessoa = total / pessoas;
    
    return {
        valorConta: conta,
        percentualGorjeta: percentual,
        valorGorjeta: valorGorjeta,
        total: total,
        valorPorPessoa: porPessoa
    };
};

function calc() {
    let c = Number(document.getElementById('conta').value);
    let g = Number(document.getElementById('gorjeta').value);
    let p = Number(document.getElementById('pessoas').value);
    
    let res = calcularGorjeta(c, g, p);
    
    document.getElementById('res').innerHTML = 
    `Conta: R$ ${res.valorConta.toFixed(2)}<br>` +
    `${res.percentualGorjeta}% gorjeta: R$ ${res.valorGorjeta.toFixed(2)}<br>` +
    `Total: R$ ${res.total.toFixed(2)}<br>` +
    `Por pessoa: R$ ${res.valorPorPessoa.toFixed(2)}`;
};