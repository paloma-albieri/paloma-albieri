# Assets 3D

A lista viva está em `components/universe/assets/manifest.ts` (origem, licença, versão, caminho, dimensões, orçamento e estado). Todos os 97 itens estão em `blockout`: geometria por código, provisória.

## Trocar um blockout por um GLB

1. Exportar para `public/models/<id>.glb`.
2. No manifesto, preencher `src: '/models/<id>.glb'`, `state`, `version`, `origin` e `license`.
3. O `AssetSlot` carrega o GLB e mantém o blockout na tela enquanto isso.

Limites de hoje:

- Para personagens, falta ligar os clipes ao `AnimationMixer` (Fase 3). Um GLB articulado apareceria parado.
- Telas, letreiros, LEDs e água são componentes separados. Os que são filhos do `AssetSlot` somem com a troca e precisam entrar no GLB ou sair do slot.

## Marcas oficiais

Imagens enviadas pela Paloma, recortadas e reduzidas em `public/assets/universo/` e usadas por `ImagePlane`, sempre na proporção e nas cores originais: `kukki-paper.webp`, `inzaggi.webp` e `pokercat-all-in.webp`. O arquivo da INZAGGI tem só 500 px; trocar quando houver um maior ou um SVG.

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
31. `building.quem`: casinha da Paloma.
32. `room.quem`: sala da casinha.
33. `prop.fridge`
34. `prop.pole`
35. `prop.address-board`
36. `prop.bookshelf`
37. `prop.coffee-table`
38. `prop.coffee-maker`
39. `prop.sweets`
40. `prop.work-desk`
41. `prop.key-rack`
42. `prop.mirror`
43. `prop.wall-photos`
44. `prop.record-player`
45. `prop.floor-lamp`
46. `prop.bed`
47. `building.social`
48. `room.social`
49. `prop.puzzle`
50. `prop.toolbox`
51. `prop.telescope`
52. `prop.easel`
53. `prop.globe`
54. `prop.social-phone`
55. `prop.post-basket`
56. `prop.profile-mirror`
57. `prop.compass`
58. `prop.content-calendar`
59. `prop.clapperboard`
60. `prop.results-screen`
61. `prop.ring-light`
62. `prop.talk-table`
63. `building.pokercat`
64. `room.pokercat`
65. `character.pokercat`
66. `prop.channel-screen`
67. `prop.lesson-board`
68. `prop.sticker-board`
69. `prop.beginner-guide`
70. `prop.podcast-desk`
71. `prop.poker-table`
72. `prop.review-shelf`
73. `prop.chip-stack`
74. `prop.ducks`
75. `building.ugc`
76. `room.ugc`
77. `prop.vanity`
78. `prop.skincare-counter`
79. `prop.clothes-rack`
80. `prop.tech-desk`
81. `prop.video-wall`
82. `prop.product-box`
83. `prop.shot-board`
84. `prop.studio-camera`
85. `building.kukki`
86. `room.kukki`
87. `character.kukki`
88. `prop.sticker-mural`
89. `prop.sticker-album`
90. `prop.journal-table`
91. `prop.pen-pot`
92. `prop.squishies`
93. `prop.washi-shelf`
94. `prop.desk-set`
95. `prop.kukki-counter`
96. `prop.story-album`
97. `prop.suitcase`
98. `prop.speaker`

**Fase 4, ainda fora do manifesto:** prédio e sala dos outros seis endereços, e os seis produtos da INZAGGI (precisam de fotos ou medidas reais).

## Script do Blender

`tools/blender/blockout_sites.py` gera os volumes do prédio já com nomes, origem e nós corretos. **Ainda não foi executado:** o Blender não está instalado na máquina de desenvolvimento, só a sintaxe foi conferida.
