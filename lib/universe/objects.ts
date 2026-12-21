import { receptionCopy } from '@/lib/content/concierge';
import { serviceSummary } from '@/lib/content/services';
import { egg, pages } from './content';
import type { InteractiveObjectDef, SceneId } from './types';

const proofs = pages.sites.sections.find((section) => section.kicker === 'Trabalhos e provas');

const cityObjects: InteractiveObjectDef[] = [
  {
    id: 'predio-sites', name: 'Sites e Sistemas', hint: 'Entrar', type: 'building', model: 'building.sites',
    position: [-5, 0, -5.2], hitArea: { size: [8.6, 7.4, 7], offset: [0, 3.7, 0] }, markerY: 9.2, animation: 'none',
    action: { enter: 'sites' }
  },
  {
    id: 'recepcao', name: receptionCopy.pt.name, hint: receptionCopy.pt.hint, type: 'building', model: 'building.reception',
    position: [3.2, 0, -2.6], hitArea: { size: [3.9, 3.5, 2.6], offset: [0, 1.75, 0] }, markerY: 4, animation: 'none',
    action: { concierge: true }
  },
  {
    id: 'mapa-diagnostico', name: 'Painel do diagnóstico', hint: serviceSummary('diagnostico', 'pt').title, type: 'furniture', model: 'prop.diagnostic-board',
    position: [0.2, 0, -0.9], hitArea: { size: [1.7, 2, 0.6], offset: [0, 1, 0] }, markerY: 2.35, animation: 'lift',
    action: { service: 'diagnostico' }
  },
  {
    id: 'placa-enderecos', name: 'Placa dos endereços', hint: 'Ver todos os endereços', type: 'furniture', model: 'prop.signpost',
    position: [7.6, 0, -2.6], hitArea: { size: [2, 3.4, 2], offset: [0, 1.7, 0] }, markerY: 3.9, animation: 'lift',
    action: { directory: true }
  },
  {
    id: 'gato-praca', name: 'Gatinho da praça', hint: 'Fazer carinho', type: 'cat', model: 'character.cat',
    position: [0.1, 0.55, 6.1], rotation: [0, 0.6, 0], hitArea: { size: [1.3, 1.2, 1.3], offset: [0, 0.4, 0] }, markerY: 1.35, animation: 'none',
    action: { egg: egg('quem', 'Fazer carinho no gato') }
  }
];

const sitesObjects: InteractiveObjectDef[] = [
  {
    id: 'computadores', name: 'Computadores', hint: serviceSummary('web', 'pt').title, type: 'device', model: 'prop.dev-desk',
    position: [-2.9, 0, -3.3], hitArea: { size: [3.6, 2.4, 1.7], offset: [0, 1.2, 0] }, markerY: 2.75, animation: 'none',
    action: { service: 'web' }
  },
  {
    id: 'robo', name: 'Robozinho de IA', hint: serviceSummary('automacao', 'pt').title, type: 'character', model: 'character.robot',
    position: [-2.5, 0, 1.9], rotation: [0, 0.75, 0], hitArea: { size: [1.3, 1.9, 1.3], offset: [0, 0.95, 0] }, markerY: 2.25, animation: 'lift',
    action: { egg: egg('sites', 'Acenar para o robozinho de IA'), service: 'automacao' }
  },
  {
    id: 'servidor', name: 'Servidor', hint: serviceSummary('sistemas', 'pt').title, type: 'device', model: 'prop.server-rack',
    position: [4.65, 0, -3.65], hitArea: { size: [1.5, 3, 1.4], offset: [0, 1.5, 0] }, markerY: 3.35, animation: 'lift',
    action: { egg: egg('sites', 'Ouvir o servidor'), service: 'sistemas' }
  },
  {
    id: 'telao', name: 'Telão', hint: 'Trabalhos e provas', type: 'device', model: 'prop.wall-screen',
    position: [1.75, 0, -4.35], hitArea: { size: [3.7, 2.2, 0.5], offset: [0, 2.55, 0] }, markerY: 4, animation: 'none',
    action: { panel: { kicker: proofs?.kicker ?? '', title: proofs?.title ?? '', items: proofs?.principles ?? [] } }
  },
  {
    id: 'quadro', name: 'Quadro de planejamento', hint: serviceSummary('direcao', 'pt').title, type: 'furniture', model: 'prop.whiteboard',
    position: [-5.3, 0, 2.2], rotation: [0, Math.PI / 2, 0], hitArea: { size: [3, 2, 0.5], offset: [0, 2.4, 0] }, markerY: 3.75, animation: 'none',
    action: { service: 'direcao' }
  },
  {
    id: 'mesa-reuniao', name: 'Mesa de reuniões', hint: 'Começar pela triagem', type: 'furniture', model: 'prop.meeting-table',
    position: [2.7, 0, 1.7], hitArea: { size: [2.9, 1.3, 2.9], offset: [0, 0.65, 0] }, markerY: 1.95, animation: 'none',
    action: { concierge: true }
  },
  {
    id: 'gato', name: 'Gatinho', hint: 'Fazer carinho', type: 'cat', model: 'character.cat',
    position: [-1.75, 1.06, -2.95], rotation: [0, 0.5, 0], hitArea: { size: [0.95, 0.8, 0.8], offset: [0, 0.35, 0] }, markerY: 1.05, animation: 'none',
    action: { egg: egg('sites', 'Fazer carinho no gato') }
  },
  {
    id: 'paloma', name: 'Paloma', hint: 'Dizer oi', type: 'character', model: 'character.paloma',
    position: [0.1, 0, -1.9], rotation: [0, 0.75, 0], hitArea: { size: [0.95, 1.9, 0.95], offset: [0, 0.95, 0] }, markerY: 2.3, animation: 'none',
    action: { egg: { text: pages.sites.speech, fx: 'wave' } }
  }
];

export const sceneObjects: Record<SceneId, InteractiveObjectDef[]> = { city: cityObjects, sites: sitesObjects };

export function objectDef(scene: SceneId, id: string): InteractiveObjectDef {
  const found = sceneObjects[scene].find((item) => item.id === id);
  if (!found) throw new Error(`Objeto "${id}" não existe na cena ${scene}`);
  return found;
}
