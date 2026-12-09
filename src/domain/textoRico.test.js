import test from 'node:test';
import assert from 'node:assert/strict';
import katex from 'katex';
import 'katex/contrib/mhchem/mhchem.js';
import { splitRico, problemasDeMarcacao, textoSimples } from './textoQuimico.js';
import { QUESTIONS } from '../data/questoes/index.js';
import { LEITURAS } from '../data/leituras/index.js';
import { GLOSSARIO } from '../data/index.js';
import { questionTexts } from './validacao/formulas.js';

test('texto rico: negrito, itálico, fórmula, expressão e asterisco literal', () => {
  assert.deepEqual(splitRico('A **chave \\ce{H2O}** e *v* = \\(K_p\\), C\\*'), [
    { tipo: 'texto', valor: 'A ' },
    { tipo: 'texto', valor: 'chave ', forte: true },
    { tipo: 'ce', valor: 'H2O', forte: true },
    { tipo: 'texto', valor: ' e ' },
    { tipo: 'texto', valor: 'v', enfase: true },
    { tipo: 'texto', valor: ' = ' },
    { tipo: 'math', valor: 'K_p' },
    { tipo: 'texto', valor: ', C*' }
  ]);
  // O * dentro de \ce{} e de \(\) não é marcação.
  assert.deepEqual(splitRico('\\(a * b\\)'), [{ tipo: 'math', valor: 'a * b' }]);
  assert.deepEqual(splitRico('sem marcação'), [{ tipo: 'texto', valor: 'sem marcação' }]);
});

test('texto rico: marcação sem fechar é apontada', () => {
  assert.deepEqual(problemasDeMarcacao('**termo** e *v*'), []);
  assert.deepEqual(problemasDeMarcacao('a **b'), ['negrito (**) sem fechar']);
  assert.deepEqual(problemasDeMarcacao('a *b'), ['itálico (*) sem fechar']);
  assert.deepEqual(problemasDeMarcacao('x \\(y'), ['\\( sem \\) de fechamento']);
});

test('texto rico: versão simples para <select> e leitores de tela', () => {
  assert.equal(textoSimples('**\\ce{H2O}** e \\(K_p = K_c(RT)^{\\Delta n}\\)'), 'H2O e K_p = K_c(RT)^Δn');
  assert.equal(textoSimples('carbono quiral C\\*'), 'carbono quiral C*');
});

// Todo texto exibido com ChemText: marcação fechada e expressões \(\) aceitas pelo KaTeX.
// Onde o texto aparece sem formatação (títulos, opções de <select>, termo e sinônimo do
// glossário), não pode haver marcação de ênfase.
const textosComMarcacao = () => [
  ...QUESTIONS.flatMap(questionTexts),
  ...[...LEITURAS.values()].flatMap((l) => [l.introducao, l.exemplo, ...l.secoes.map((s) => s.texto), ...l.pontosChave].map((texto) => ({ onde: `leitura ${l.subtemaId}`, texto }))),
  ...GLOSSARIO.map((g) => ({ onde: `glossário ${g.id}`, texto: g.explicacao }))
].filter((item) => item.texto);

test('conteúdo: marcação de ênfase fechada e expressões aceitas pelo KaTeX', () => {
  const erros = [];
  textosComMarcacao().forEach(({ onde, texto }) => {
    problemasDeMarcacao(texto).forEach((problema) => erros.push(`${onde}: ${problema} em "${texto.slice(0, 80)}"`));
    splitRico(texto).filter((parte) => parte.tipo === 'math').forEach((parte) => {
      try {
        katex.renderToString(parte.valor, { throwOnError: true });
      } catch (error) {
        erros.push(`${onde}: \\(${parte.valor}\\) (${String(error.message).split('\n')[0]})`);
      }
    });
  });
  assert.deepEqual(erros, []);
});

test('conteúdo: sem marcação onde o texto aparece sem formatação', () => {
  const marcacao = /\*|\\\(/;
  const simples = [
    ...QUESTIONS.flatMap((q) => [q.criterio, ...(q.opcoes || []).map((o) => o.texto)].map((texto) => ({ onde: q.id, texto }))),
    ...[...LEITURAS.values()].flatMap((l) => l.secoes.map((s) => ({ onde: l.subtemaId, texto: s.titulo }))),
    ...GLOSSARIO.flatMap((g) => [g.termo, g.sinonimo].map((texto) => ({ onde: g.id, texto })))
  ].filter((item) => item.texto && marcacao.test(item.texto));
  assert.deepEqual(simples, []);
});
