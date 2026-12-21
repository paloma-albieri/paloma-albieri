# Revisao local da jornada

Data: 2026-10-08. Ambiente: Next.js development, localhost:3001.
Referencia: etapa de validacao, publicacao e entrega da arquitetura de Sites & Experiencias Web no Notion.

## Correcoes realizadas

- Escape fecha o menu movel a partir dos links e devolve o foco ao botao.
- Atalho PT/JP para pular a navegacao e focar o conteudo principal.
- Controles de idioma e menu com area minima de 44 px e nomes acessiveis.
- Maior afastamento de ancoras do cabecalho fixo no celular.
- Espacamento inicial corrigido nas paginas de servicos, privacidade, trilhas e case.
- Foco programatico no resultado de sucesso ou erro do formulario.

## Evidencias locais

- Menu: Escape a partir de um link fechou a navegacao e retornou ao botao.
- Atalho: Enter transferiu o foco para conteudo-principal.
- Ancora do formulario a 390 px: topo em 155.6 px, cabecalho terminando em 126.3 px.
- Formulario rapido: quatro campos visiveis obrigatorios (nome, e-mail, contexto e autorizacao).
- Envio vazio bloqueado pela validacao nativa, com foco no nome; nenhuma submissao realizada.
- Alternancia entre versoes completa e rapida sem rolagem horizontal a 390 px.
- A 320 px: servicos PT, servico Web JP, triagem JP e diagnostico PT sem rolagem horizontal; nenhum campo visivel sem label e nenhuma imagem sem atributo alt.
- Servico Web PT a 1440 px sem rolagem horizontal; CTAs seguem para triagem?track=presenca.
- Pop-up de cookies legivel a 390 px; Escape fechou e retornou o foco a Preferencias de cookies.
- Calendario Google carregou dias e horarios disponiveis. Nao foi criada reserva.
- Contraste dos tokens sobre fundo escuro: texto secundario 5.16:1; rosa de destaque 4.99:1. Estes calculos nao cobrem todos os estados e fundos do site.
- TypeScript sem erros; 28 testes de copy e 5 testes de tracking aprovados.

## Limites desta revisao

Nao e certificacao WCAG. Nao foi executado scanner axe, leitor de tela NVDA/VoiceOver nem teste de zoom real a 200%. O calendario e um iframe de terceiro, cuja interface e idioma dependem do Google e das configuracoes do navegador. O resultado de foco apos resposta HTTP foi implementado, mas nao exercitado com submissao real nesta revisao.

## Antes de publicar

- Revisar a pagina de privacidade, incluindo prazos de conservacao e configuracoes reais dos fornecedores.
- Conferir as versoes PT/JP com leitor de tela e zoom a 200%.
- Validar build de producao e aprovar a publicacao.

## Depois de publicar

- Enviar contato de teste identificado, verificar registro na Netlify e recebimento na caixa correta.
- Criar reserva de teste autorizada; conferir fuso, confirmacao e convite; cancelar a reserva depois.
- Verificar que recusar cookies nao carrega Analytics e aceitar registra page_view no GA4.
- Desativar medicao aprimorada automatica no GA4 conforme README para evitar eventos duplicados ou URLs nao filtradas.
- Confirmar generate_lead no GA4 depois de envio aceito. Nao confundir resposta HTTP com entrega na caixa de e-mail.
- Registrar evidencias, configuracoes, responsavel por acessos e rotina de manutencao.

Nenhuma publicacao foi realizada nesta revisao.
