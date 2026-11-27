import type { GuideCard, GuideCategory } from '@/types';

export const guides: GuideCard[] = [
  {
    id: 'buses-de-audio',
    title: 'Buses de Áudio (Master, A, B, C... G)',
    category: 'Áudio',
    purpose:
      'Criar saídas de som separadas (ex.: uma para a live, outra para o retorno do palco e outra exclusiva para convidados do vMix Call).',
    tags: ['bus', 'master', 'audio follow video', 'retorno', 'mix-minus'],
    steps: [
      'Vá em Settings, Audio Outputs para ativar os Buses extras (A, B, etc.) caso não apareçam no mixer.',
      'No mixer de cada canal de áudio, clique nas letras M (Master/Live) ou A / B / C para escolher para onde aquele som vai.',
      'Para o som do canal acompanhar automaticamente o corte da câmera, ative o ícone de setas cruzadas (Audio Follow Video) no canal.',
    ],
  },
  {
    id: 'overlays',
    title: 'Overlays (Camadas 1 a 4 sobre o vídeo)',
    category: 'Vídeo / Interface',
    purpose:
      'Colocar logos, legendas (Lower Thirds), placares ou janelas Picture-in-Picture (PiP) por cima da imagem principal sem cortar a câmera.',
    tags: ['overlay', 'pip', 'lower third', 'logo', 'camada'],
    steps: [
      'Na parte inferior de cada input, use os botões numerados 1, 2, 3 e 4 para jogar aquele elemento direto no ar como camada (o número 4 fica por cima de todos os outros).',
      'Clique em Overlay (no rodapé direito do vMix) para escolher o efeito de entrada/saída (Fade, Slide, Fly) e a duração da transição de cada canal de overlay.',
    ],
  },
  {
    id: 'multiview',
    title: 'MultiView (Composição de várias telas em um único input)',
    category: 'Vídeo / Interface',
    purpose:
      'Montar telas divididas (2 ou 3 convidados lado a lado), molduras personalizadas ou colocar um fundo atrás de uma câmera recortada.',
    tags: ['multiview', 'tela dividida', 'crop', 'pip', 'composicao'],
    steps: [
      'Crie um input vazio (Add Input, Colour ou uma imagem de fundo).',
      'Clique na engrenagem desse input e abra a aba MultiView.',
      'Nas camadas 1 a 10, selecione os inputs (câmeras, chamadas, logos) que ficarão dentro da cena e clique em Position para ajustar tamanho, recorte (Crop) e posição na tela.',
    ],
  },
  {
    id: 'atalhos-shortcuts',
    title: 'Atalhos (Shortcuts) no teclado ou Stream Deck',
    category: 'Operação / Controle',
    purpose:
      'Automatizar ações com um clique (ex.: entrar legenda, mutar microfone, iniciar gravação ou cortar câmera).',
    tags: ['shortcut', 'stream deck', 'atalho', 'automacao', 'tecla'],
    steps: [
      'Acesse Settings, Shortcuts e clique em Add.',
      'Em Key/Control, clique em Find e aperte a tecla ou botão físico desejado.',
      'Em Function, escolha a ação (ex.: Cut, OverlayInput1In, AudioOnOff) e selecione o Input correspondente.',
    ],
  },
  {
    id: 'ndi-output',
    title: 'NDI Output (Enviar o sinal do vMix para outro PC ou tela na rede)',
    category: 'Rede / Saída',
    purpose:
      'Mandar a imagem limpa (sem legendas) ou o programa final pela rede local para outro computador de gravação, telão ou OBS.',
    tags: ['ndi', 'output', 'rede', 'obs', 'gravacao'],
    steps: [
      'Clique na engrenagem ao lado do botão External (no rodapé do vMix) e abra Outputs / NDI / SRT.',
      'Na linha Output 1 (ou Output 2), clique no botão NDI para deixá-lo verde e escolha a fonte (Output para sinal final ou Preview/Input para sinal limpo).',
    ],
  },
  {
    id: 'configuracao-streaming',
    title: 'Configuração de Streaming (YouTube, Facebook e RTMP)',
    category: 'Rede / Saída',
    purpose:
      'Enviar a transmissão ao vivo para uma ou mais plataformas simultaneamente com estabilidade.',
    tags: ['streaming', 'youtube', 'facebook', 'rtmp', 'bitrate'],
    steps: [
      'Clique na engrenagem ao lado do botão Stream no rodapé do vMix.',
      'Nas abas 1, 2 ou 3, escolha o destino (YouTube Live, Facebook ou Custom RTMP Server), cole a URL e a chave de transmissão (Stream Key).',
      'Em Quality, clique na engrenagem para definir a resolução (ex.: 1920x1080) e o Video Bitrate (use entre 3500 e 6000 kbps para Full HD 30fps, sempre deixando margem de segurança na sua internet de upload).',
    ],
  },
  {
    id: 'gravacao-multicorder',
    title: 'Gravação Principal e MultiCorder (Gravar câmeras isoladas)',
    category: 'Operação / Controle',
    purpose:
      'Gravar o corte final da live ou capturar cada câmera limpa separadamente para editar depois.',
    tags: ['gravacao', 'record', 'multicorder', 'ssd', 'camera'],
    steps: [
      'Para gravar o sinal final, clique na engrenagem de Record, escolha a pasta em um SSD rápido, selecione o formato (MP4 ou AVI) e o bitrate.',
      'Para gravar câmeras isoladas ao mesmo tempo, clique na engrenagem de MultiCorder, marque quais inputs de câmera deseja gravar e defina a pasta de destino.',
      'Ative os botões Record e MultiCorder no rodapé antes de iniciar a transmissão.',
    ],
  },
  {
    id: 'vmix-call-convidados',
    title: 'vMix Call (Trazer convidados remotos pelo navegador)',
    category: 'Rede / Saída',
    purpose:
      'Conectar entrevistados ou palestrantes à distância sem que eles precisem instalar nenhum programa.',
    tags: ['vmix call', 'convidado', 'navegador', 'remoto', 'banda'],
    steps: [
      'Clique em Add Input, Video Call, escolha Host a Call e copie o link gerado e a senha de acesso.',
      'Envie o link para o convidado abrir no Google Chrome ou Microsoft Edge (no PC ou celular).',
      'No input da chamada, clique com o botão direito para ajustar a largura de banda (Video Bandwidth) caso a internet do convidado oscile e defina qual Bus de áudio ele vai ouvir.',
    ],
  },
  {
    id: 'chroma-key',
    title: 'Chroma Key (Recorte de Fundo Verde ou Azul)',
    category: 'Vídeo / Interface',
    purpose:
      'Remover o fundo verde atrás do apresentador para colocar cenários virtuais, gráficos ou apresentações.',
    tags: ['chroma key', 'fundo verde', 'colour key', 'cenario virtual'],
    steps: [
      'Abra a engrenagem do input da câmera e vá na aba Colour Key.',
      'Clique no conta-gotas ao lado de Key Colour e selecione o tom médio do fundo verde na imagem (evite áreas muito escuras ou estouradas de luz).',
      'Ajuste os controles deslizantes de Chroma Key Filter e Luma até recortar o contorno sem deixar bordas verdes nos cabelos ou roupas.',
    ],
  },
  {
    id: 'data-sources',
    title: 'Data Sources (Planilhas e textos atualizados ao vivo)',
    category: 'Operação / Controle',
    purpose:
      'Alimentar placares, nomes de palestrantes, versículos ou preços automaticamente a partir de uma planilha Excel, CSV ou Google Sheets.',
    tags: ['data source', 'excel', 'csv', 'google sheets', 'placar', 'gt title'],
    steps: [
      'No menu inferior direito do vMix, clique no ícone de menu (três linhas) e abra Data Sources Manager.',
      'Clique no sinal de + para adicionar sua fonte (Excel, CSV ou Google Sheets) e selecione a aba da planilha.',
      'Abra a engrenagem do seu título (GT Title), vá na aba Title Editor, clique em Data Source no campo de texto desejado e vincule à coluna correspondente.',
    ],
  },
  {
    id: 'instant-replay',
    title: 'Instant Replay (Replay de lances em câmera lenta)',
    category: 'Vídeo / Interface',
    purpose:
      'Gravar continuamente até 4 câmeras para marcar gols, jogadas ou momentos importantes e reproduzir em câmera lenta na hora.',
    tags: ['instant replay', 'replay', 'camera lenta', 'marcacao', 'ssd'],
    steps: [
      'Clique em Add Input, Instant Replay, selecione as câmeras que serão gravadas, a taxa de quadros (FPS) e uma pasta em SSD com bastante espaço livre.',
      'Durante a transmissão, clique nos botões de marcação rápida (5s, 10s, 20s) assim que o lance acontecer.',
      'Selecione o evento marcado na lista do controlador de Replay e clique em Play Events ajustando o controle deslizante de velocidade (Speed).',
    ],
  },
];

export const guideCategoryAccent: Record<GuideCategory, string> = {
  Áudio: 'text-sky-400 border-sky-500/40 bg-sky-500/10',
  'Vídeo / Interface': 'text-violet-400 border-violet-500/40 bg-violet-500/10',
  'Operação / Controle': 'text-amber-400 border-amber-500/40 bg-amber-500/10',
  'Rede / Saída': 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10',
};
