/** Fases do cabelo da Paloma, tiradas das fotos dela. `streak` = mechas da frente; `tips` = pontas. */
export const hairStyles = [
  { id: 'vinho', name: 'Pontas vinho', hair: '#231A1B', streak: '#2C1D1F', tips: '#6E2A30' },
  { id: 'preto', name: 'Preto', hair: '#1C181A', streak: '#1C181A', tips: '#1C181A' },
  { id: 'rosa', name: 'Mechas rosa', hair: '#2A2022', streak: '#E0607F', tips: '#B9485F' },
  { id: 'loiro', name: 'Loiro', hair: '#C99A5B', streak: '#EACB8C', tips: '#DDB06C' },
  { id: 'lilas', name: 'Mechas lilás', hair: '#3A2F35', streak: '#B79BB4', tips: '#A58AA6' },
  { id: 'azul', name: 'Mechas azuis', hair: '#20242B', streak: '#5E86A8', tips: '#8FA3B3' },
  { id: 'cobre', name: 'Acobreado', hair: '#5B3A26', streak: '#B0713C', tips: '#BC7C44' }
] as const;

export type HairId = (typeof hairStyles)[number]['id'];

export const hairCopy = {
  title: 'Meu cabelo também tem personalidade própria.',
  kicker: 'Minhas muitas versões',
  lead: 'Preto, rosa, loiro, azul, acobreado... Já perdi a conta de quantas vezes decidi experimentar uma nova versão de mim.\n\nEscolha uma das minhas fases e veja a transformação.\n\nA personalidade continua. A cor do cabelo é negociável.'
};
