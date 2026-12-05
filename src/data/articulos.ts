export type ArticuloLink = {
  id: string
  titulo: string
  resumen: string
  año: string
  fuente: string
  tema: 'javascript' | 'ai' | 'js-ai'
  href: string
}

/** Lecturas tempranas / fundacionales sobre JavaScript e IA (enlaces externos). */
export const articulosHistoricos: ArticuloLink[] = [
  {
    id: 'crockford-misunderstood',
    titulo: 'JavaScript: The World’s Most Misunderstood Programming Language',
    resumen:
      'El ensayo clásico de Douglas Crockford que defendió a JS cuando aún se veía como un juguete del navegador.',
    año: '2001',
    fuente: 'crockford.com',
    tema: 'javascript',
    href: 'https://crockford.com/javascript/javascript.html',
  },
  {
    id: 'ajax-garrett',
    titulo: 'Ajax: A New Approach to Web Applications',
    resumen:
      'Jesse James Garrett nombra “Ajax” y explica cómo JavaScript asíncrono cambia las apps web — un punto de inflexión de 2005.',
    año: '2005',
    fuente: 'Adaptive Path',
    tema: 'javascript',
    href: 'https://web.archive.org/web/20180118133832/http://adaptivepath.org/ideas/ajax-new-approach-web-applications/',
  },
  {
    id: 'v8-chromium',
    titulo: 'V8: a new JavaScript engine for Google Chrome',
    resumen:
      'El anuncio del motor V8: JS compilado just-in-time y el salto de rendimiento que abre el camino a Node y apps serias.',
    año: '2008',
    fuente: 'Chromium Blog',
    tema: 'javascript',
    href: 'https://blog.chromium.org/2008/09/v8-javascript-engine.html',
  },
  {
    id: 'nodejs-about',
    titulo: 'About Node.js — JavaScript on the server',
    resumen:
      'La idea que Ryan Dahl popularizó en 2009: el mismo lenguaje del navegador, ahora en el servidor con I/O no bloqueante.',
    año: '2009',
    fuente: 'nodejs.org',
    tema: 'javascript',
    href: 'https://nodejs.org/en/about',
  },
  {
    id: 'dartmouth-ai',
    titulo: 'A Proposal for the Dartmouth Summer Research Project on Artificial Intelligence',
    resumen:
      'El documento de 1955 que acuñó “artificial intelligence” y convocó el verano de Dartmouth — el origen del campo.',
    año: '1955',
    fuente: 'Stanford / McCarthy et al.',
    tema: 'ai',
    href: 'http://www-formal.stanford.edu/jmc/history/dartmouth/dartmouth.html',
  },
  {
    id: 'attention-is-all-you-need',
    titulo: 'Attention Is All You Need',
    resumen:
      'El paper de Vaswani et al. (2017) que introduce los transformers — base de GPT, Copilot y casi toda la IA generativa actual.',
    año: '2017',
    fuente: 'arXiv',
    tema: 'ai',
    href: 'https://arxiv.org/abs/1706.03762',
  },
  {
    id: 'tensorflow-js',
    titulo: 'Introducing TensorFlow.js: Machine Learning in JavaScript',
    resumen:
      'Google lleva modelos de ML al navegador y a Node con TensorFlow.js — una de las primeras puentes serias entre IA y JS.',
    año: '2018',
    fuente: 'TensorFlow Blog',
    tema: 'js-ai',
    href: 'https://blog.tensorflow.org/2018/03/introducing-tensorflowjs-machine-learning.html',
  },
  {
    id: 'ml5js',
    titulo: 'ml5.js — Friendly machine learning for the web',
    resumen:
      'La capa “amigable” sobre TensorFlow.js pensada para artistas y la web creativa; IA accesible desde el front-end.',
    año: '2018',
    fuente: 'ml5js.org',
    tema: 'js-ai',
    href: 'https://ml5js.org/',
  },
]

export const temaLabel: Record<ArticuloLink['tema'], string> = {
  javascript: 'JavaScript',
  ai: 'IA',
  'js-ai': 'JS × IA',
}
