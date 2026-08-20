function calcularAcrescimo(preco, percentual) {
    const acrescimo = preco * (percentual / 100);
    const precoFinal = preco + acrescimo;
    return precoFinal;
}
