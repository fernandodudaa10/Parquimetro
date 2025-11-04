class Parquimetro {
    /**
     * Define as tarifas e tempos do parquímetro.
     */
    constructor() {
        // As tarifas devem estar ordenadas de forma crescente
        this.tarifas = [
            { valor: 1.00, tempoMinutos: 30 },
            { valor: 1.75, tempoMinutos: 60 },
            { valor: 3.00, tempoMinutos: 120 }
        ];
    }

    /**
     * Calcula o tempo de estacionamento e o troco com base no valor pago.
     * @param {number} valorPago - O valor inserido pelo usuário.
     * @returns {object} Um objeto contendo o tempo (minutos), troco (R$), e uma mensagem de erro, se aplicável.
     */
    calcular(valorPago) {
        if (valorPago < 1.00) {
            return { erro: "Valor insuficiente. O valor mínimo é R$1,00." };
        }

        let tarifaSelecionada = this.tarifas[0]; // Começa com a tarifa mínima

        // Percorre as tarifas para encontrar a maior que o valor pago cobre
        for (const tarifa of this.tarifas) {
            if (valorPago >= tarifa.valor) {
                tarifaSelecionada = tarifa;
            } else {
                // Se o valor pago for menor que a próxima tarifa, paramos o loop
                break;
            }
        }
        
        const troco = valorPago - tarifaSelecionada.valor;
        return {
            tempoMinutos: tarifaSelecionada.tempoMinutos,
            // Usamos toFixed(2) para garantir duas casas decimais no troco
            troco: troco.toFixed(2) 
        };
    }
}

// --- Funções de Interface e Interação ---

const parquimetro = new Parquimetro();

function simularEstacionamento() {
    const valorInput = document.getElementById('valorInput');
    const resultadoDiv = document.getElementById('resultado');
    
    // Converte o valor para um número de ponto flutuante
    const valorPago = parseFloat(valorInput.value);

    // Limpa resultados anteriores
    resultadoDiv.innerHTML = '';
    resultadoDiv.classList.remove('mensagem-erro', 'mensagem-sucesso');

    if (isNaN(valorPago) || valorPago <= 0) {
        resultadoDiv.innerHTML = 'Por favor, insira um valor válido.';
        resultadoDiv.classList.add('mensagem-erro');
        return;
    }

    const resultado = parquimetro.calcular(valorPago);

    if (resultado.erro) {
        resultadoDiv.innerHTML = resultado.erro;
        resultadoDiv.classList.add('mensagem-erro');
    } else {
        resultadoDiv.innerHTML = `
            <p><strong>Tempo de permanência:</strong> ${resultado.tempoMinutos} minutos</p>
            <p><strong>Troco:</strong> R$ ${resultado.troco}</p>
        `;
        resultadoDiv.classList.add('mensagem-sucesso');
    }
}