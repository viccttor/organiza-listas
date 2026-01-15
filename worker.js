let cancelado = false;
let inicio = 0;

self.onmessage = e => {
    if (e.data.tipo === 'cancel') {
        cancelado = true;
        return;
    }

    if (e.data.tipo === 'start') {
        cancelado = false;
        inicio = performance.now();
        processar(e.data);
    }
};

function limparItem(item) {
    return item
        .trim()
        .replace(/,$/, '')
        .replace(/^['"]|['"]$/g, '');
}

function parse(texto) {
    return [...new Set(
        texto
            .split(/\r?\n|,/)
            .map(limparItem)
            .filter(Boolean)
    )];
}


function formatar(lista, porLinha, aspas) {
    let out = '';
    for (let i = 0; i < lista.length; i++) {
        out += `${aspas}${lista[i]}${aspas}`;
        out += (i + 1) % porLinha === 0 ? ',\n' : ', ';
    }
    return out.replace(/,\s*$/, '');
}


function progresso(atual, total) {
    const tempo = (performance.now() - inicio) / 1000;
    const vel = atual / tempo;
    const restante = vel ? Math.ceil((total - atual) / vel) : null;

    self.postMessage({
        tipo: 'progress',
        progresso: Math.floor((atual / total) * 100),
        tempoRestante: restante
    });
}

function processar({ modo, lista1, lista2, itensPorLinha, aspas }) {
    const l1 = parse(lista1);
    const l2 = parse(lista2);
    let res = '';

    if (modo === 'comparar') {
        const set2 = new Set(l2);
        const ok = [], nok = [];

        l1.forEach((v, i) => {
            if (cancelado) return self.postMessage({ tipo: 'cancelado' });
            set2.has(v) ? ok.push(v) : nok.push(v);
            if (i % 500 === 0) progresso(i, l1.length);
        });

        res =
`ENCONTRADOS (${ok.length})
${formatar(ok, itensPorLinha, aspas)}

NAO ENCONTRADOS (${nok.length})
${formatar(nok, itensPorLinha, aspas)}`;
    }

    if (modo === 'formatar') {
        res = formatar(l1, itensPorLinha, aspas);
    }

    if (modo === 'duplicados') {
        const map = {};
        l1.forEach(v => map[v] = (map[v] || 0) + 1);
        res = Object.entries(map)
            .filter(x => x[1] > 1)
            .map(x => `${x[0]} (${x[1]})`)
            .join('\n');
    }

    self.postMessage({ tipo: 'done', resultado: res });
}
