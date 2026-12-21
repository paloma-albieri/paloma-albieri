# Assets 3D

A lista viva está em `components/universe/assets/manifest.ts` (origem, licença, versão, caminho, dimensões, orçamento e estado). Todos os 30 itens estão em `blockout`: geometria por código, provisória.

## Trocar um blockout por um GLB

1. Exportar para `public/models/<id>.glb`.
2. No manifesto, preencher `src: '/models/<id>.glb'`, `state`, `version`, `origin` e `license`.
3. O `AssetSlot` carrega o GLB e mantém o blockout na tela enquanto isso.

Limites de hoje:

- Para personagens, falta ligar os clipes ao `AnimationMixer` (Fase 3). Um GLB articulado apareceria parado.
- Telas, letreiros, LEDs e água são componentes separados. Os que são filhos do `AssetSlot` somem com a troca e precisam entrar no GLB ou sair do slot.

## Convenções

| Tema | Regra |
| --- | --- |
| Escala | 1 unidade = 1 metro. Aplicar escala antes de exportar |
| Orientação | No GLB: Y para cima, frente em +Z. No Blender: Z para cima, frente em -Y |
| Origem | Centro da base, apoiada em y = 0. Peças de parede: centro da largura, y = 0 no piso, encostadas em z = 0 |
| Meshes | `GEO_nome`, em inglês e minúsculas |
| Materiais | `MAT_nome`, PBR metal/rugosidade, no máximo 4 por modelo |
| Texturas | Potência de 2, até 1024 (2048 só em prédio e sala). KTX2 ainda não tem carregador configurado; usar WebP |
| Compressão | Meshopt. Draco está desligado porque busca o decodificador em CDN externo |
| Colisores | `COL_nome`: caixa simples, fica invisível |
| Piso caminhável | `WALK_nome`: plano simples, fica invisível (Fase 5) |
| Entrada | `ENTRY_door`: empty na soleira |
| Interação | `INTERACT_main`: empty no ponto em que o personagem para |
| Clipes | `Idle`, `Walk`, `Run`, `Sit`, `Interact`, `Wave`; gatos também `Sleep`. Em loop e sem deslocar a raiz |

## Modelos a produzir externamente

**Primeiro (Fase 3, validar o pipeline)**

1. `building.sites`: prédio Sites e Sistemas.
2. `character.paloma`: avatar com rig e 6 clipes.
3. `character.npc`: corpo base com rig, com roupas e cabelos trocáveis.

**Digital Lab**

4. `room.sites`: sala recortada
5. `prop.dev-desk`: mesa com computadores
6. `prop.server-rack`: servidor
7. `prop.wall-screen`: telão
8. `prop.whiteboard`: quadro
9. `prop.meeting-table`: mesa de reuniões
10. `character.robot`: robozinho
11. `character.cat`: gato com rig e variações de pelagem

**Praça**

12. `city.plaza`: chão, ruas e canteiros
13. `prop.fountain`
14. `prop.tree`
15. `prop.cherry`
16. `prop.lamp`
17. `prop.bench`
18. `prop.signpost`
19. `prop.coffee-cart`
20. `building.reception`: recepção central, pavilhão aberto com balcão.
21. `prop.diagnostic-board`: painel do diagnóstico.
22. `building.inzaggi`: prédio INZAGGI Store.
23. `room.inzaggi`: sala da loja.
24. `prop.cat-tower`
25. `prop.cat-backpack`
26. `prop.cat-feeder`
27. `prop.cat-paw-bed`
28. `prop.cat-toy`
29. `prop.cat-sleeping-bag`
30. `prop.shop-counter`

**Fase 4, ainda fora do manifesto:** prédio e sala dos outros seis endereços, e os seis produtos da INZAGGI (precisam de fotos ou medidas reais).

## Script do Blender

`tools/blender/blockout_sites.py` gera os volumes do prédio já com nomes, origem e nós corretos. **Ainda não foi executado:** o Blender não está instalado na máquina de desenvolvimento, só a sintaxe foi conferida.
