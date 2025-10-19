function sortear() {
    // 1. OBTENÇÃO E TRATAMENTO DOS VALORES
    
    // Obtém o valor do input (string) e remove espaços em branco
    const strQuantidade = document.getElementById('quantidade').value.trim();
    const strDe = document.getElementById('de').value.trim();
    const strAte = document.getElementById('ate').value.trim();

    // Converte para número inteiro (usando a string tratada)
    const quantidade = parseInt(strQuantidade);
    const de = parseInt(strDe);
    const ate = parseInt(strAte);

    // 2. VALIDAÇÃO DOS CAMPOS (Deve vir antes da lógica de sorteio!)

    // Validação da Quantidade
    if (strQuantidade === '') {
        alert('Por favor, digite uma quantidade.');
        return;
    } else if (quantidade < 1 || isNaN(quantidade)) {
        alert('A quantidade deve ser um número maior ou igual a 1.');
        return;
    }

    // Validação do campo 'De' (Inicial)
    if (strDe === '') {
        alert('Por favor, digite o número inicial (campo De).');
        return;
    } else if (de < 1 || isNaN(de)) {
        alert('O número inicial (campo De) deve ser maior ou igual a 1.');
        return;
    }

    // Validação do campo 'Até' (Final)
    if (strAte === '') {
        alert('Por favor, digite o número final (campo Até).');
        return;
    } else if (ate < 1 || isNaN(ate)) {
        alert('O número final (campo Até) deve ser maior ou igual a 1.');
        return;
    }

    // Validação da lógica (Ex: Número Inicial não pode ser maior que o Final)
    if (de >= ate) {
        alert('O número inicial (Campo De) deve ser menor que o número final (Campo Até).');
        return;
    }
    
    // Validação da quantidade de números disponíveis para sorteio sem repetição
    if (quantidade > (ate - de + 1)) {
        alert('A quantidade de números a sortear é maior que o intervalo disponível.');
        return;
    }

    // 3. LÓGICA DE SORTEIO (Agora que a validação passou)
    
    // console.log('Validação bem-sucedida. Iniciando sorteio...');
    
    let sorteados = [];
    let numero;

    // Loop que garante que o número não se repita
    for (let i = 0; i < quantidade; i++) {
        // Assume-se que 'obterNumeroAleatorio' está definida em outro lugar
        numero = obterNumeroAleatorio(de, ate); 

        // Enquanto o número gerado já estiver no array de sorteados, gera um novo.
        while (sorteados.includes(numero)) {
            numero = obterNumeroAleatorio(de, ate);
        }
        sorteados.push(numero);
    }

    // 4. EXIBIÇÃO DO RESULTADO E ATUALIZAÇÃO DA INTERFACE

    let resultado = document.getElementById('resultado');
    // Uso de template string para melhor legibilidade
    resultado.innerHTML = `<label class="texto__paragrafo">Números sorteados: ${sorteados.join(', ')}</label>`;
    
    // Assume-se que 'alterarStatusBotao' está definida em outro lugar
    alterarStatusBotao(); 
}

    //5. FUNÇÃO QUE TIRA O NUMERO ALEATÓRIO
function obterNumeroAleatorio(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
}
    //6.ALTERANDO CLASS DO BOTÃO
function alterarStatusBotao() {
    let botao = document.getElementById('btn-reiniciar');
    //se botão contém(class desabilitado)(classList é a lista do class do código)
    if (botao.classList.contains('container__botao-desabilitado')){
        botao.classList.remove('container__botao-desabilitado');
        //como eu removi o css dele, então preciso adicionar algo como o outro botão parecido com ele
        botao.classList.add('container__botao');
    } else {
        botao.classList.remove('container__botao');
        botao.classList.add('container__botao-desabilitado');
        //o caminho inverso para voltar a ser desativado depois de ser usado
    }

}
    //BOTÃO REINICIAR
function reiniciar(){
    document.getElementById ('quantidade').value = '';
    document.getElementById ('de').value = '';
    document.getElementById ('ate').value = '';
    
    document.getElementById('resultado').innerHTML = '<label class="texto__paragrafo">Números sorteados:  </label>';
    botao = document.getElementById('btn-reiniciar');
    if (botao.classList.contains('container__botao')){
        botao.classList.remove('container__botao');
        botao.classList.add('container__botao-desabilitado');
    }

}
