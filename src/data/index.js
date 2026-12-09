import etapasData from './etapas.json' with { type: 'json' };
import elementosData from './elementos.json' with { type: 'json' };
import estruturasData from './estruturas.json' with { type: 'json' };
import glossarioData from './glossario.json' with { type: 'json' };
import revisaoData from './revisao.json' with { type: 'json' };
import creditosData from './creditos.json' with { type: 'json' };
import { TAXONOMY_AREAS, TAXONOMY_META } from './taxonomia/index.js';
import { createTaxonomyIndex } from '../domain/taxonomia.js';

export const ETAPAS = etapasData.etapas;
export const ETAPAS_OBSERVACAO = etapasData.observacao;
export { TAXONOMY_META };

// Elementos (massas da IUPAC/CIAAW; fontes e datas em ELEMENTOS_META.fontes).
export const ELEMENTOS = elementosData.elementos;
export const ELEMENTOS_META = elementosData.meta;

// Galeria de estruturas (SMILES) da tela Ferramentas.
export const ESTRUTURAS = estruturasData.estruturas;

// Índice único usado pelas telas e pelo recomendador.
export const TAXONOMIA = createTaxonomyIndex(TAXONOMY_AREAS, ETAPAS);

// Glossário das palavras menos comuns das questões (src/domain/glossario.js).
export const GLOSSARIO = glossarioData.termos;

// Revisão de professor do conteúdo (questões, leituras e glossário com "revisado": true).
export const REVISAO = revisaoData;
// "Prof. Nome (IFPI, Campus X)", para os textos da interface.
export const REVISOR_TEXTO = `${revisaoData.tratamento} ${revisaoData.revisor} (${revisaoData.instituicao}, ${revisaoData.campus})`;

// Créditos do projeto, na ordem de exibição; a revisão do conteúdo entra por último.
export const CREDITOS = [...creditosData.pessoas, { papel: 'Revisão do conteúdo de Química', nome: REVISOR_TEXTO }];
