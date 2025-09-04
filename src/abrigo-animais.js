class AbrigoAnimais {
  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const animais = {
      Rex: { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      Mimi: { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      Fofo: { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      Zero: { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      Bola: { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      Bebe: { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      Loco: { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
    };

    const brinquedosValidos = new Set(Object.values(animais).flatMap(a => a.brinquedos));

    const p1 = brinquedosPessoa1.split(',').map(b => b.trim().toUpperCase());
    const p2 = brinquedosPessoa2.split(',').map(b => b.trim().toUpperCase());
    const ordem = ordemAnimais.split(',').map(a => a.trim());

    if (ordem.some(a => !animais[a]) || new Set(ordem).size !== ordem.length) {
      return { lista: undefined, erro: 'Animal inválido' };
    }

    const validaBrinquedos = (pessoa) => {
      const set = new Set();
      for (let b of pessoa) {
        if (!brinquedosValidos.has(b) || set.has(b)) return false;
        set.add(b);
      }
      return true;
    };

    if (!validaBrinquedos(p1) || !validaBrinquedos(p2)) {
      return { lista: undefined, erro: 'Brinquedo inválido' };
    }

    const subsequencia = (lista, prefs) => {
      let i = 0;
      for (let item of lista) {
        if (item === prefs[i]) i++;
        if (i === prefs.length) return true;
      }
      return i === prefs.length;
    };

    const adotados = { p1: 0, p2: 0 };
    const resultado = { lista: [], erro: false };

    for (let animal of ordem) {
      const { tipo, brinquedos } = animais[animal];
      let cond1 = subsequencia(p1, brinquedos);
      let cond2 = subsequencia(p2, brinquedos);

      if (animal === 'Loco') {
        cond1 = adotados.p1 > 0;
        cond2 = adotados.p2 > 0;
      }

      let destino = 'abrigo';

      if (cond1 && !cond2 && adotados.p1 < 3) {
        destino = 'pessoa 1';
        adotados.p1++;
      } else if (cond2 && !cond1 && adotados.p2 < 3) {
        destino = 'pessoa 2';
        adotados.p2++;
      } else if (cond1 && cond2) {
        if (tipo !== 'gato') {
          destino = 'abrigo';
        } else {
          destino = 'abrigo';
        }
      }

      resultado.lista.push(`${animal} - ${destino}`);
    }

    resultado.lista.sort();
    return resultado;
  }
}

export { AbrigoAnimais as AbrigoAnimais };
