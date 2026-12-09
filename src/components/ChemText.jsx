import React, { useContext, useMemo } from 'react';
import katex from 'katex';
import 'katex/contrib/mhchem';
import { splitRico } from '../domain/textoQuimico.js';
import { marcarTermos } from '../domain/glossario.js';
import { GlossarioContexto } from './glossarioContexto.js';

// Mostra texto de estudo: trechos \ce{...} (fórmulas, KaTeX com mhchem), \(...\)
// (expressões matemáticas, KaTeX), **negrito** e *itálico* (guia de ênfase em
// README, "Banco de questões"). A saída do KaTeX inclui MathML (lido por leitores de tela) e HTML
// (visual). Tudo vem do pacote instalado: nada é baixado em tempo de execução.
// Dentro de uma questão (GlossarioProvider), as palavras do glossário viram botões
// que abrem a explicação; `semGlossario` desliga isso (usado no próprio balão).
const cache = new Map();

const renderKatex = (tex) => {
  if (!cache.has(tex)) {
    let html;
    try {
      html = katex.renderToString(tex, { throwOnError: true, output: 'htmlAndMathml' });
    } catch {
      html = null;
    }
    cache.set(tex, html);
  }
  return cache.get(tex);
};

// Negrito e itálico envolvem o pedaço já pronto (texto, termo do glossário ou fórmula).
const comEnfase = (part, node) => {
  let result = node;
  if (part.enfase) result = <em>{result}</em>;
  if (part.forte) result = <strong>{result}</strong>;
  return result;
};

export default function ChemText({ text, as: Tag = 'span', className = '', semGlossario = false }) {
  const glossario = useContext(GlossarioContexto);
  const ativo = Boolean(glossario) && !semGlossario;
  const buscador = glossario?.buscador;
  const bloqueadoNaQuestao = glossario?.bloqueado;
  const parts = useMemo(() => {
    const partes = splitRico(text);
    if (!ativo) return partes;
    // Um termo marcado num trecho não se repete nos trechos seguintes do mesmo texto.
    const usados = new Set();
    const bloqueado = (entrada) => usados.has(entrada.id) || bloqueadoNaQuestao(entrada);
    return partes.flatMap((part) => {
      if (part.tipo !== 'texto') return [part];
      const segmentos = marcarTermos(part.valor, buscador, bloqueado);
      segmentos.forEach((segmento) => { if (segmento.tipo === 'termo') usados.add(segmento.entrada.id); });
      return segmentos.map((segmento) => ({ ...segmento, forte: part.forte, enfase: part.enfase }));
    });
  }, [text, ativo, buscador, bloqueadoNaQuestao]);

  return (
    <Tag className={className}>
      {parts.map((part, index) => {
        let node;
        if (part.tipo === 'texto') node = part.valor;
        else if (part.tipo === 'termo') node = <glossario.Termo texto={part.valor} entrada={part.entrada} contexto={glossario} />;
        else {
          const html = renderKatex(part.tipo === 'ce' ? `\\ce{${part.valor}}` : part.valor);
          // Fórmula inválida (só acontece com texto digitado pelo estudante): mostra o texto cru.
          node = html === null
            ? <code className="text-slate-300">{part.valor}</code>
            : <span className="chem" dangerouslySetInnerHTML={{ __html: html }} />;
        }
        return <React.Fragment key={index}>{comEnfase(part, node)}</React.Fragment>;
      })}
    </Tag>
  );
}
