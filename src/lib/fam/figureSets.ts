// src/lib/fam/figureSets.ts
//
// Figuras-conjunto nas lições desenhadas (dono, 21/dez/2026 17:15):
// um parágrafo que é SÓ imagens (≥2) é uma figura única — os rótulos
// de perigo do Dangerous Goods (divisões 4.1…6.2), os pictogramas GHS
// do Chemical Safety — e NÃO uma pilha de imagens em largura total
// (o preflight punha cada <img> em bloco e a figura virava um "salto"
// enorme de scroll no telemóvel). O parser agrupa o conjunto num
// único <figure> com grelha compacta responsiva e funde o parágrafo
// seguinte "*Figure — …*" como a legenda única da figura.
// Funções puras, sem efeitos: textos, legendas e fontes não mudam —
// só a apresentação. Imagens únicas de conteúdo não são tocadas.

const IMG_TAG = /<img\b[^>]*>/g;

/** Se o HTML for um parágrafo composto apenas por ≥2 imagens (e
 *  espaços), devolve as tags <img>; caso contrário, null. */
export function figureSetImgs(html: string): string[] | null {
  const m = html.trim().match(/^<p>([\s\S]*)<\/p>$/);
  if (!m) return null;
  const imgs = m[1].match(IMG_TAG) ?? [];
  if (imgs.length < 2) return null;
  const rest = m[1].replace(IMG_TAG, '').replace(/&nbsp;/g, '').trim();
  if (rest) return null;
  return imgs;
}

/** Se o HTML for o parágrafo-legenda "*Figure — …*" (itálico integral
 *  a abrir com "Figure —"), devolve o HTML interno da legenda;
 *  caso contrário, null. */
export function figureCaptionInner(html: string): string | null {
  const m = html
    .trim()
    .match(/^<p><em>(Figure\s+—[\s\S]*)<\/em><\/p>$/);
  return m ? `<em>${m[1]}</em>` : null;
}

/** Monta o <figure> do conjunto: grelha das imagens + legenda única
 *  (quando existe). A grelha é estilizada por .h101-figset no
 *  componente da página desenhada. */
export function buildFigureSetHtml(
  imgs: string[],
  captionInner: string | null,
): string {
  const caption = captionInner
    ? `<figcaption>${captionInner}</figcaption>`
    : '';
  return `<figure class="h101-figset"><div class="h101-figset-grid">${imgs.join(
    '',
  )}</div>${caption}</figure>`;
}
