let isScientific = false;
const display = document.getElementById('result');

function toggleMode() {
    isScientific = !isScientific;
    const container = document.getElementById('buttons-container');
    const btn = document.getElementById('modeBtn');
    if (isScientific) {
        container.classList.add('sci-active');
        btn.innerText = "Mudar para Simples";
    } else {
        container.classList.remove('sci-active');
        btn.innerText = "Mudar para Científica";
    }
}

function appendNumber(num) {
    if (display.value === "0") {
        display.value = num;
    } else {
        display.value += num;
    }
}

// Lógica de Bloqueio das Operações
function appendOp(op) {
    let valor = display.value;

    // Se o valor for 0 e a operação NÃO for subtração, bloqueia
    if (valor === "0" && op !== '-') {
        alert("Operação bloqueada para o valor zero!");
        return;
    }
    
    // Se o valor for 0 e for subtração, substitui o 0 pelo sinal
    if (valor === "0" && op === '-') {
        display.value = '-';
        return;
    }

    display.value += op;
}

function clearDisplay() {
    display.value = "0";
}

function calculate(type) {
    let valor = display.value;

    if (valor === "0" || valor === "") {
        alert("Não há valores para calcular!");
        return;
    }

    try {
        if (type === '%') {
            display.value = eval(valor) / 100;
        } else {
            // Eval processa a string de cálculo
            display.value = eval(valor);
        }
    } catch (e) {
        display.value = "Erro";
    }
}

function sciCalc(type) {
    let val = parseFloat(display.value);
    
    // Bloqueia raiz e outras funções se for 0, exceto Pi
    if (val === 0 && type !== 'pi') {
        alert("Funções científicas bloqueadas para o valor zero!");
        return;
    }

    switch(type) {
        case 'sin': display.value = Math.sin(val * Math.PI / 180).toFixed(4); break;
        case 'cos': display.value = Math.cos(val * Math.PI / 180).toFixed(4); break;
        case 'tan': display.value = Math.tan(val * Math.PI / 180).toFixed(4); break;
        case 'pi': display.value = Math.PI.toFixed(6); break;
        case 'sqrt': display.value = Math.sqrt(val); break;
        case 'fact': display.value = factorial(val); break;
    }
}

function factorial(n) {
    if (n < 0) return "Erro";
    if (n === 0 || n === 1) return 1;
    let res = 1;
    for (let i = n; i > 1; i--) res *= i;
    return res;
}