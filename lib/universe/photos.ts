/** Fotos enviadas pela Paloma para o site: só recorte e redução de tamanho, sem retoque. */
const photo = (file: string, width: number, height: number, alt: string) => ({ url: `/assets/universo/paloma/${file}.webp`, width, height, ratio: width / height, alt });

export const photos = {
  retrato: photo('retrato', 1107, 1402, 'Paloma sentada, de blazer preto, com o queixo apoiado na mão, na frente de uma grande moeda dourada'),
  retratoPrincipal: photo('retrato-principal', 1122, 1402, 'Paloma sentada, de blazer preto, com o queixo apoiado na mão, olhando para o lado'),
  retratoSemMoeda: photo('retrato-sem-moeda', 1000, 1266, 'Paloma sentada, de blazer preto, com o queixo apoiado na mão'),
  gatos: photo('gatos', 312, 312, 'Kukki, Oruin e Maron sentados lado a lado, de frente para a câmera'),
  gatosInicio: photo('gatos-inicio', 312, 312, 'Oruin sentado sozinho, de frente para a câmera'),
  codigo: photo('codigo', 640, 640, 'Paloma sorrindo com uma caneca, na frente de um notebook com código na tela'),
  kukkiMaron: photo('kukki-maron', 800, 503, 'Kukki, laranja e branco, e Maron, rajado e branco, juntos numa manta felpuda'),
  oruin: photo('oruin', 560, 560, 'Oruin, gato todo rajado, encarando a câmera com cara de poucos amigos'),
  maron: photo('natal', 640, 640, 'Maron vestido de árvore de Natal, com Kukki espiando atrás'),
  cafe: photo('cafe', 560, 712, 'Água quente caindo sobre o pó de café no coador de papel'),
  sobreMim: photo('sobre-mim', 795, 1000, 'Paloma olhando por cima do ombro, de suéter preto, cabelo comprido com pontas acobreadas e argolas douradas'),
  quadroGatos: photo('quadro-gatos', 900, 675, 'Kukki, Oruin e Maron sentados lado a lado'),
  quadroPrada: photo('quadro-prada', 480, 640, 'Duas mulheres de preto e óculos escuros segurando canecas com frases'),
  quadroNaruto: photo('quadro-naruto', 373, 640, 'Ilustração do time 7 de Naruto sob o céu azul'),
  quadroBts: photo('quadro-bts', 480, 640, 'Sete rapazes com a camisa amarela da seleção brasileira, fotografados de baixo'),
  quadroPirata: photo('quadro-pirata', 360, 640, 'Montagem do pirata Jack Sparrow dentro da pintura O Grito'),
  oculos: photo('oculos', 560, 560, 'Duas mãos segurando óculos escuros contra o céu, em preto e branco')
};

export type PhotoId = keyof typeof photos;
