/**
 * Textos de Social Media: estúdio 3D (`room`) e página escrita (`page`).
 * Fonte oficial: docs/universo-3d/TEXTOS-SOCIAL-MEDIA.md, conferida por teste.
 * O texto do protótipo continua guardado em content.json (pages.social), sem uso na tela.
 */
export const socialRoom = {
  hint: 'Cada objeto responde a uma dúvida de quem quer contratar.',
  found: 'Descobertas no estúdio',
  /** Frase pintada na parede, uma linha por item. */
  wall: ['Postar e sair correndo', 'não é estratégia.', 'É cardio.'],
  zones: {
    objetivo: { name: 'Objetivo', text: 'Antes do post, a pergunta. Antes da pergunta, um café.' },
    planejamento: { name: 'Planejamento', text: 'Aqui toda ideia ganha um motivo e uma data. As outras ganham um abraço.' },
    resultados: { name: 'Resultados', text: 'Onde os números contam a verdade e ninguém briga com eles.' },
    gravacao: { name: 'Gravação', text: 'Um roteiro, uma luz boa e a coragem de apertar o botão.' },
    conversa: { name: 'Conversa', text: 'O melhor lugar para contar o que está travando.' }
  },
  callCat: 'Convocar o diretor',
  catCall: 'Maron! Reunião de pauta. Tem petisco!',
  speaker: {
    name: 'Caixa de som', hint: 'Escolher a trilha da gravação',
    lines: ['Som na caixa. Se sair dancinha, foi pesquisa de campo.', 'Essa é para editar no ritmo. Corte seco, café quente.', 'Silêncio no estúdio! Menos para a música.']
  },
  welcome: 'Pode entrar! Antes de falar de post, me conta: o que precisa mudar no seu negócio?',
  opinion: 'Nem todo negócio precisa postar todos os dias.',
  objects: {
    'cesto-posts': {
      hint: 'O que custa postar por postar', line: 'Aqui descansam os posts feitos só para não deixar o perfil parado.',
      kicker: 'Comece por aqui', title: 'Publicar é apenas uma parte do trabalho.',
      text: 'Antes de criar conteúdo, quero entender o que sua empresa precisa conquistar. Atrair gente nova? Virar referência no seu segmento? Transformar mais conversas em agendamentos?'
    },
    bussola: {
      hint: 'Para onde vamos?', line: 'Sem destino, qualquer post parece um bom caminho.',
      kicker: 'O objetivo', title: 'O que precisa mudar no seu negócio?',
      text: 'Essa é a minha primeira pergunta. Escolhemos juntos um objetivo principal e como vamos perceber que ele está mais perto. Os assuntos, os formatos e a frequência vêm depois.'
    },
    'espelho-perfil': {
      hint: 'O que as pessoas entendem?', line: 'O seu perfil diz o que você faz ou só mostra que você existe?',
      kicker: 'O perfil', title: 'O que as pessoas entendem quando veem o seu perfil?',
      text: 'Quem não entende o que você faz vai embora sem avisar. Olho a bio, os links, os conteúdos e o caminho até o contato para descobrir o que mudar primeiro.'
    },
    calendario: {
      hint: 'O que postar, e quando?', line: 'Tem dia de postar, dia de analisar e dia de descansar.',
      kicker: 'O plano', title: 'O que postar, e quando?',
      text: 'Cada conteúdo entra no calendário com um motivo. Um ajuda as pessoas a descobrirem você. Outro responde à dúvida que faltava para elas marcarem um horário. A frequência depende da estratégia e do que cabe na sua rotina.'
    },
    claquete: {
      hint: 'Como virar conteúdo?', line: 'Luz, câmera... e um roteiro, por favor.',
      kicker: 'O conteúdo', title: 'Como transformar isso em conteúdo?',
      text: 'Com pautas e roteiros que fazem sentido para o seu negócio. Se você tem quem produza, eu oriento e reviso. Se prefere delegar, eu também crio, edito e publico o que você aprovar.'
    },
    grafico: {
      hint: 'Está funcionando?', line: 'Curtida é gostosa. Só não paga boleto.',
      kicker: 'Os resultados', title: 'Está funcionando?',
      text: 'Acompanho o que acontece depois do clique. Se as pessoas chegam à agenda e desistem, por exemplo, quero descobrir em que ponto isso acontece. Com esses dados, definimos o que testar.'
    }
  },
  table: {
    hint: 'Qual apoio combina com você?', line: 'Senta aqui. O café já está na mesa.',
    kicker: 'Três jeitos de trabalhar comigo', title: 'Escolha o apoio que faz sentido para a sua equipe.',
    items: [
      { title: 'Consultoria', text: 'Para definir prioridades.' },
      { title: 'Assessoria', text: 'Para orientar quem já produz e publica.' },
      { title: 'Gestão', text: 'Para delegar também a produção e a publicação.' }
    ]
  },
  ringLight: { hint: 'Acender a ring light', line: 'Luz, câmera, estratégia!' },
  cat: { name: 'Maron, diretor de conteúdo', hint: 'Fazer carinho', line: 'Prrrr... pauta aprovada. Agora, soneca.' }
};

export const socialPage = {
  /** Faixa que desliza com a rolagem (enfeite: não é lida em voz alta). */
  band: ['Pergunta antes do post', 'Direção antes da pressa', 'Conversa antes da curtida'],
  hero: {
    kicker: 'Social Media',
    title: 'Publicar é apenas uma parte do trabalho.',
    text: 'Antes de criar conteúdo, quero entender o que sua empresa precisa conquistar. Depois a gente decide o que dizer, para quem e em qual formato.',
    button: 'Falar comigo',
    /** As partes do trabalho, na ordem em que acontecem: publicar é uma das nove. */
    board: ['Entender', 'Pesquisar', 'Planejar', 'Roteirizar', 'Criar', 'Revisar', 'Publicar', 'Acompanhar', 'Ajustar'],
    highlight: 'Publicar'
  },
  focus: {
    title: 'O que precisa mudar no seu negócio?',
    text: 'Escolha a frase que mais parece com o seu momento.',
    link: 'Quero resolver isso',
    options: [
      { title: 'Pouca gente nova me encontra.', text: 'Eu olharia primeiro para quem está vendo os seus conteúdos e se essas pessoas têm o perfil de cliente que você busca.' },
      { title: 'Me seguem, mas não chamam.', text: 'Eu olharia para o caminho entre o perfil e o contato. Está claro o que você oferece e qual é o próximo passo?' },
      { title: 'Chamam, mas não fecham.', text: 'Eu olharia para o que acontece depois da mensagem ou do clique na agenda. Mais posts podem não resolver isso.' },
      { title: 'Ainda não me veem como referência.', text: 'Eu olharia para as dúvidas que levam alguém a salvar, compartilhar e voltar.' },
      { title: 'Quem compra não volta.', text: 'Eu olharia para o que o cliente recebe de você depois da primeira compra.' }
    ]
  },
  process: {
    title: 'Primeiro eu entendo. Depois a gente publica.',
    text: 'Na assessoria e na gestão, recomendo um ciclo inicial de 90 dias. É tempo para conhecer o negócio, colocar o plano em prática e comparar resultados.',
    steps: [
      { when: 'Dias 1 a 15', title: 'entender', text: 'estudo o seu negócio, o seu público, os concorrentes e o que os dados atuais mostram.' },
      { when: 'Dias 16 a 30', title: 'planejar', text: 'definimos o objetivo e montamos a estratégia e o primeiro calendário para você aprovar.' },
      { when: 'Segundo mês', title: 'testar', text: 'os conteúdos vão ao ar e eu acompanho os indicadores toda semana.' },
      { when: 'Terceiro mês', title: 'ajustar', text: 'comparamos os períodos e decidimos o que manter, mudar ou parar de fazer.' }
    ],
    note: 'Não prometo vendas nem crescimento em prazo fixo. O que eu entrego é um plano claro, acompanhamento e uma explicação honesta do que os dados mostram.'
  },
  services: {
    title: 'Escolha o apoio que faz sentido para a sua equipe.',
    labels: { who: 'Para quem', gets: 'O que recebe', runs: 'Quem executa' },
    items: [
      { title: 'Consultoria Estratégica', kind: 'pontual', who: 'quer entender o que está acontecendo e decidir por onde começar.',
        gets: 'diagnóstico das redes e da concorrência, uma reunião e um plano de ação de 30 dias.', runs: 'você ou a sua equipe.' },
      { title: 'Assessoria Estratégica', kind: 'mensal', who: 'tem quem produza e publique, mas precisa de direção.',
        gets: 'estratégia trimestral, calendário mensal, pautas, roteiros, revisão dos materiais, relatório e reunião todo mês.', runs: 'a sua equipe, com a minha orientação.' },
      { title: 'Gestão Estratégica de Social Media', kind: 'mensal', who: 'quer delegar a estratégia e a execução.',
        gets: 'tudo da assessoria, mais direção criativa, textos, design, edição de vídeos, programação e publicação.', runs: 'eu. Você envia os materiais e aprova o calendário.' }
    ],
    goodToKnow: {
      title: 'Bom saber',
      items: [
        'Canais, quantidade de conteúdos e revisões são combinados na proposta.',
        'Não faço gestão de anúncios pagos.',
        'Responder mensagens e gravar presencialmente não estão incluídos. Se você precisar, conversamos à parte.'
      ]
    }
  },
  contact: {
    title: 'Tem gente no seu perfil decidindo se te chama.',
    text: 'Quando o caminho não está claro, essa pessoa vai embora e você nem fica sabendo quem era. Em uma conversa gratuita de até 15 minutos, a gente entende o que está travando e qual apoio faz sentido para o seu negócio.',
    dialog: 'Em uma conversa gratuita de até 15 minutos, a gente entende o que está travando e qual apoio faz sentido para o seu negócio.',
    button: 'Escolher um horário',
    buttonHint: 'Você marca direto na minha agenda, sem custo e sem compromisso.',
    writeTitle: 'Prefere escrever?',
    form: {
      title: 'Quer que eu te chame?',
      text: 'Três respostas rápidas e eu continuo a conversa.',
      moment: 'O que mais parece com o seu momento?',
      unsure: 'Ainda não sei.',
      name: 'Seu nome',
      reply: 'Por onde eu te respondo?',
      channels: [
        { id: 'whatsapp', label: 'WhatsApp', field: 'Seu WhatsApp, com o código do país', type: 'tel', complete: 'tel', submit: 'Me chama no WhatsApp', success: 'Eu te chamo no WhatsApp em até 2 dias úteis. Se quiser adiantar, já escolha um horário.' },
        { id: 'email', label: 'E-mail', field: 'Seu e-mail', type: 'email', complete: 'email', submit: 'Me responde por e-mail', success: 'Eu te respondo por e-mail em até 2 dias úteis. Se quiser adiantar, já escolha um horário.' }
      ],
      consent: 'Autorizo o uso destas informações para a Paloma me responder.',
      promise: 'Eu respondo em até 2 dias úteis.',
      privacy: 'Como cuido dos seus dados',
      sending: 'Enviando...',
      success: { title: 'Recebi! Agora é comigo.' },
      error: { text: 'Não consegui receber o seu pedido agora. A mensagem já está pronta para ir pelo WhatsApp.', button: 'Enviar pelo WhatsApp' }
    }
  },
  game: {
    label: 'Conquistas',
    open: 'Ver conquistas',
    close: 'Fechar conquistas',
    unlocked: 'Conquista desbloqueada',
    locked: 'Bloqueada',
    achievements: [
      { id: 'pergunta', title: 'Primeira pergunta', clue: 'Chegue à pergunta que abre todo projeto.' },
      { id: 'bussola', title: 'Bússola na mão', clue: 'Escolha o que precisa mudar no seu negócio.' },
      { id: 'mapa', title: '90 dias no mapa', clue: 'Percorra as quatro etapas do ciclo.' },
      { id: 'apoio', title: 'Apoio encontrado', clue: 'Abra os três serviços.' }
    ],
    final: { title: 'Estratégia completa.', text: 'Agora só falta o seu negócio.' }
  }
};
