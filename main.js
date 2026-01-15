let worker;
let resultadoFinal = '';

const lista1 = document.getElementById('lista1');
const lista2 = document.getElementById('lista2');
const resultadoEl = document.getElementById('resultado');
const progressBar = document.getElementById('progressBar');
const progressContainer = document.getElementById('progressContainer');

document.getElementById('modo').addEventListener('change', e => {
    document.getElementById('lista2Container')
        .classList.toggle('d-none', e.target.value !== 'comparar');
});

function processar() {
    if (!lista1.value.trim()) {
        alert('Lista 1 vazia');
        return;
    }

    worker?.terminate();
    worker = new Worker('worker.js');

    progressContainer.classList.remove('d-none');
    progressBar.style.width = '0%';

    worker.postMessage({
        tipo: 'start',
        modo: modo.value,
        lista1: lista1.value,
        lista2: lista2.value,
        itensPorLinha: +itensPorLinha.value,
        aspas: aspas.value
    });

    worker.onmessage = e => {
        const { tipo, progresso, resultado, tempoRestante } = e.data;

        if (tipo === 'progress') {
            progressBar.style.width = progresso + '%';
            progressBar.textContent = tempoRestante
                ? `${progresso}% • ~${tempoRestante}s`
                : `${progresso}%`;
        }

        if (tipo === 'done') {
            progressContainer.classList.add('d-none');
            resultadoFinal = resultado;
            resultadoEl.textContent = resultado;
        }

        if (tipo === 'cancelado') {
            progressContainer.classList.add('d-none');
            resultadoEl.textContent = 'Processamento cancelado.';
        }
    };
}

function cancelar() {
    worker?.postMessage({ tipo: 'cancel' });
}

function copiar() {
    navigator.clipboard.writeText(resultadoFinal);
}

function toggleTema() {
    const html = document.documentElement;
    html.dataset.bsTheme = html.dataset.bsTheme === 'dark' ? 'light' : 'dark';
}
