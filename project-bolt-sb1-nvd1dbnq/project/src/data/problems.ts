import type { Problem, ChecklistItem } from '@/types';

export const problems: Problem[] = [
  {
    id: 'audio-eco-duplicado',
    title: 'Áudio com eco ou som duplicado (vMix Call)',
    category: 'Áudio',
    cause:
      'O áudio da chamada está voltando para o convidado ou indo duas vezes para o Master.',
    tags: ['vMix Call', 'eco', 'som duplicado', 'master', 'bus'],
    steps: [
      'Abra o mixer de áudio do canal do convidado (vMix Call).',
      'Certifique-se de que o botão M (Master) está ativado, mas verifique a origem do áudio dele.',
      'Em Audio Source, mude de Master para Bus A (ou outro Bus exclusivo) e envie para esse Bus apenas o áudio que o convidado precisa ouvir (sem a própria voz dele).',
      'Desative o botão verde de fone (Solo) se estiver usando a mesma saída do monitor.',
    ],
  },
  {
    id: 'tela-preta-captura',
    title: 'Tela preta na captura de câmera ou placa',
    category: 'Vídeo / Captura',
    cause:
      'Resolução ou taxa de quadros (FPS) incompatível entre a câmera e o input do vMix, ou outro programa segurando a placa.',
    tags: ['Blackmagic', 'Elgato', 'NDI', 'tela preta', 'captura', 'fps'],
    steps: [
      'Clique com o botão direito no Input da câmera e selecione Reset.',
      'Se continuar preto, clique na engrenagem do Input, aba General, e mude Resolution e Frame Rate de Default para o padrão exato da câmera (ex.: 1920x1080 e 59.94p ou 29.97p).',
      'Verifique se o OBS, Zoom ou o software da própria placa não está aberto em segundo plano bloqueando o sinal.',
    ],
  },
  {
    id: 'live-travando-frames',
    title: 'Live travando, engasgando ou perdendo frames',
    category: 'Rede / Stream',
    cause:
      'Bitrate de envio maior que o upload real da internet ou sobrecarga na placa de vídeo (GPU).',
    tags: ['drop frames', 'bitrate', 'gpu', 'stream', 'travando'],
    steps: [
      'Olhe no rodapé do vMix: se o ícone de GPU estiver vermelho/alto (>85%), feche prévias desnecessárias ou desative efeitos pesados (como Virtual Sets em 4K).',
      'Se o ícone de Stream estiver vermelho/laranja, abra a engrenagem de Stream sem parar a live (se possível) ou reduza o Bitrate na próxima reconexão (ex.: de 6000 kbps para 3500 kbps).',
      'Ative a opção Low Latency / Adaptive Bitrate nas configurações de qualidade do stream se a internet estiver oscilando.',
    ],
  },
  {
    id: 'erro-gpu-d3d',
    title: 'Erro de GPU (D3DERR_INVALIDCALL ou vMix fechando sozinho)',
    category: 'Sistema / GPU',
    cause:
      'Driver da placa de vídeo desatualizado, superaquecimento ou conflito entre placa integrada (Intel) e dedicada (NVIDIA).',
    tags: ['gpu', 'd3d', 'driver', 'nvidia', 'crash', 'fechando'],
    steps: [
      'Abra as configurações do Windows, Sistema, Tela, Elementos Gráficos.',
      'Adicione o vMix64.exe e marque Alto Desempenho (forçando o uso da GPU dedicada).',
      'No vMix, vá em Settings, Performance e desative High Input Performance Mode se o erro persistir.',
    ],
  },
  {
    id: 'audio-dessincronizado',
    title: 'Áudio dessincronizado com a imagem (Delay)',
    category: 'Áudio',
    cause:
      'Processamento da placa de captura de vídeo demorando mais que a entrada direta da mesa de som.',
    tags: ['delay', 'dessincronizado', 'audio delay', 'latencia'],
    steps: [
      'Clique na engrenagem do Input de áudio da mesa de som.',
      'Vá até a aba General ou Audio Settings.',
      'No campo Audio Delay (ms), adicione entre 100 e 250 ms (milissegundos) e ajuste ouvindo até bater com o movimento da boca.',
    ],
  },
  {
    id: 'ndi-nao-aparece',
    title: 'NDI não aparece na lista de inputs ou fica travando',
    category: 'Vídeo / Captura',
    cause:
      'Rede Wi-Fi em vez de cabo, firewall bloqueando portas NDI ou versão diferente do NDI Tools/Access Manager.',
    tags: ['NDI', 'access manager', 'firewall', 'rede', 'wi-fi'],
    steps: [
      'Confirme que o computador transmissor e o do vMix estão na mesma rede e, de preferência, no cabo Ethernet.',
      'Abra o NDI Access Manager no PC de origem e confira se o grupo está em Public (ou no mesmo grupo nomeado).',
      'Teste desativar temporariamente o firewall ou liberar as portas NDI para ver se o sinal surge no vMix.',
    ],
  },
  {
    id: 'vmix-call-sem-retorno',
    title: 'Convidado do vMix Call não ouve o retorno ou não consegue entrar',
    category: 'vMix Call',
    cause:
      'Navegador bloqueou câmera/microfone, senha/sala errada ou saída de áudio não roteada para a chamada.',
    tags: ['vMix Call', 'convidado', 'navegador', 'retorno', 'permissao'],
    steps: [
      'Peça para o convidado conferir o ícone de cadeado/câmera na barra do navegador (Chrome/Edge) e permitir microfone e câmera.',
      'No vMix, abra a configuração do input vMix Call e confira se Audio Source está enviando o mix correto (sem eco/retorno indesejado).',
      'Se o convidado estiver em conexão instável, reduza a qualidade de vídeo da chamada para manter o áudio estável.',
    ],
  },
  {
    id: 'gravacao-falhando',
    title: 'Gravação falhando ou vídeo corrompido / sem espaço em disco',
    category: 'Sistema / GPU',
    cause:
      'Disco de destino lotado, escrita lenta (HD mecânico saturado) ou formato de gravação incompatível com o codec.',
    tags: ['gravacao', 'disco', 'ssd', 'corrompido', 'espaco'],
    steps: [
      'Pare a gravação com calma se possível e verifique o espaço livre no disco onde o vMix grava (Settings, Recording).',
      'Prefira gravar em SSD (NVMe ou SATA) em vez de HD externo lento ou pendrive.',
      'Use formatos mais seguros contra queda de energia/travamento (como .mp4 com configurações adequadas ou .avi/MKV conforme seu fluxo de pós-produção).',
    ],
  },
  {
    id: 'captura-piscando',
    title: 'Placa de captura com imagem piscando ou mudando de resolução sozinha',
    category: 'Vídeo / Captura',
    cause:
      'Cabo HDMI frouxo/ruim, sinal da câmera alternando entre 1080p e 1080i, ou HDCP ativo em fonte não permitida.',
    tags: ['hdmi', 'resolucao', 'hdcp', 'piscando', 'captura'],
    steps: [
      'Trave a saída HDMI da câmera em uma resolução fixa (ex.: 1080p59.94 ou 1080p29.97) em vez de Auto.',
      'Teste trocar o cabo HDMI por um certificado de boa qualidade e curta distância.',
      'Abra as propriedades do input no vMix e fixe a resolução/FPS em vez de deixar em Default.',
    ],
  },
  {
    id: 'audio-cortando-saturando',
    title: 'Áudio cortando, estalando (pop/click) ou saturando no vermelho',
    category: 'Áudio',
    cause:
      'Sample rate diferente (ex.: 44.1 kHz vs 48 kHz), buffer de áudio curto demais ou ganho alto demais na entrada.',
    tags: ['sample rate', '48khz', 'buffer', 'saturando', 'pop', 'click'],
    steps: [
      'Padronize tudo em 48 kHz (Windows, mesa de som/interface e vMix).',
      'Abaixe os ganhos até os medidores do vMix trabalharem na faixa verde/amarela, evitando pico constante no vermelho.',
      'Se houver estalos constantes, aumente levemente o buffer de áudio/latência da interface ou revise o cabo/clock digital.',
    ],
  },
  {
    id: 'stream-cai-rtmp',
    title: 'Stream cai toda hora ou não conecta no YouTube / Facebook / RTMP',
    category: 'Rede / Stream',
    cause:
      'Chave de transmissão (Stream Key) expirada/incorreta, URL errada ou bloqueio de rede/firewall.',
    tags: ['rtmp', 'stream key', 'youtube', 'facebook', 'conexao'],
    steps: [
      'Gere uma nova chave de stream no painel da plataforma (YouTube/etc.) e cole sem espaços extras no vMix.',
      'Confira se a URL do servidor (rtmp://...) está completa e atualizada.',
      'Teste o upload real da internet e reduza o bitrate se a conexão estiver oscilando.',
    ],
  },
  {
    id: 'transicao-lenta-preset',
    title: 'Corte / transição lenta ou preset demorando para carregar',
    category: 'Sistema / GPU',
    cause:
      'Muitos inputs pesados abertos (vídeos grandes, browsers/vMix Social, títulos pesados) ou RAM/VRAM no limite.',
    tags: ['preset', 'transicao', 'ram', 'vram', 'lento'],
    steps: [
      'Remova ou desative inputs que não estão em uso naquele momento da live.',
      'Reduza resoluções exageradas de imagens/vídeos estáticos que não precisam ser 4K na tela.',
      'Reinicie o preset ou o vMix no intervalo adequado se o uso de memória estiver subindo progressivamente.',
    ],
  },
  {
    id: 'legenda-travada',
    title: 'Legenda / Lower Third / GT Title não atualiza ou fica travado na tela',
    category: 'Vídeo / Captura',
    cause:
      'Campo de texto não vinculado corretamente à fonte de dados (Data Source) ou animação ainda em execução.',
    tags: ['gt title', 'lower third', 'legenda', 'data source', 'csv'],
    steps: [
      'Abra o título/GT e verifique se os campos de texto estão apontando para a linha/coluna correta do Data Sources.',
      'Clique no botão de atualizar/avançar dados ou acione a transição de saída (Overlay / Transition In/Out) novamente.',
      'Se o texto vier de planilha/CSV/Google Sheets, confira se o arquivo foi salvo/atualizado e se o intervalo de atualização está ativo.',
    ],
  },
  {
    id: 'saida-externa-monitor',
    title: 'Saída externa (segundo monitor / projetor / telão) não aparece ou vai para a tela errada',
    category: 'Sistema / GPU',
    cause:
      'Modo de exibição do Windows em Duplicar em vez de Estender, ou número de monitor alterado.',
    tags: ['segundo monitor', 'projetor', 'display', 'win p', 'estender'],
    steps: [
      'Pressione Win + P no Windows e deixe em Estender.',
      'Vá em Settings, Display no vMix e confirme qual saída (Output 1, Fullscreen, etc.) está atribuída ao monitor correto.',
      'Verifique se a resolução e taxa de atualização do monitor secundário são suportadas pela saída configurada.',
    ],
  },
  {
    id: 'replay-instantaneo',
    title: 'Replay Instantâneo não marca ou não toca o clipe',
    category: 'Sistema / GPU',
    cause:
      'Pasta de gravação do Replay sem espaço/permissão ou câmera não marcada para gravar no Replay.',
    tags: ['replay', 'instant replay', 'clipe', 'mark', 'event'],
    steps: [
      'Abra a configuração do Instant Replay e confirme qual câmera está habilitada para captura do replay.',
      'Verifique se a pasta configurada para armazenar os clipes tem espaço livre e permissão de escrita.',
      'Teste marcar um evento (Mark / Event) e reproduzir manualmente antes de precisar do lance ao vivo.',
    ],
  },
  {
    id: 'mic-vaza-chamada',
    title: 'Mic local do operador / apresentador vaza na chamada ou no fundo',
    category: 'Áudio',
    cause:
      'Roteamento incorreto de Bus ou falta de Mix-Minus no canal de retorno.',
    tags: ['mix-minus', 'bus', 'vazamento', 'fone', 'retorno'],
    steps: [
      'Confira quais canais estão enviados para o Bus usado no retorno/chamada.',
      'Garanta que o microfone de quem fala não volte para o próprio ouvido com atraso (eco).',
      'Use fone fechado (circumaural) para evitar vazamento do som do monitor para o microfone.',
    ],
  },
  {
    id: 'srt-nao-conecta',
    title: 'SRT não conecta ou perde pacotes no caminho',
    category: 'Rede / Stream',
    cause:
      'Porta bloqueada, IP/porta incorretos, Passphrase errada ou Latency baixa demais para a rota da internet.',
    tags: ['srt', 'passphrase', 'latency', 'porta', 'pacotes'],
    steps: [
      'Confira IP público/local, porta, modo (Caller / Listener) e senha (Passphrase) em ambos os lados.',
      'Aumente levemente o valor de Latency (ms) do SRT se houver instabilidade na rota de rede.',
      'Garanta que a porta usada esteja liberada no firewall/roteador quando atuar como Listener.',
    ],
  },
  {
    id: 'video-loop-trava',
    title: 'Vídeo em loop / MP4 trava ou fica sem som',
    category: 'Vídeo / Captura',
    cause:
      'Codec de vídeo difícil de decodificar em tempo real (ex.: H.265/HEVC pesado ou bitrate variável extremo) ou arquivo corrompido.',
    tags: ['mp4', 'loop', 'h264', 'h265', 'codec', 'corrompido'],
    steps: [
      'Converta o vídeo para um MP4 com codec H.264 e áudio AAC (48 kHz) com taxa de quadros constante (CFR).',
      'Ative ou ajuste o Loop nas propriedades do input de vídeo se ele precisar repetir.',
      'Teste reproduzir o arquivo fora do vMix para confirmar que o arquivo não está corrompido.',
    ],
  },
  {
    id: 'vmix-congela-abertura',
    title: 'vMix congela na tela de abertura ou trava ao abrir um preset específico',
    category: 'Sistema / GPU',
    cause:
      'Preset corrompido, input problemático tentando carregar na inicialização ou driver gráfico com bug.',
    tags: ['preset', 'congela', 'crash', 'driver', 'abertura'],
    steps: [
      'Abra o vMix sem carregar o último preset automaticamente ou abra um preset vazio primeiro.',
      'Se um preset específico trava ao abrir, abra o arquivo .vmix (ou faça backup dele) e remova/isole inputs externos problemáticos para testar.',
      'Atualize ou reverta o driver da GPU caso o travamento tenha começado após atualização do Windows ou da placa.',
    ],
  },
  {
    id: 'audio-sistema-windows',
    title: 'Áudio do sistema do Windows não entra no vMix',
    category: 'Áudio',
    cause:
      'Saída padrão do Windows diferente da entrada capturada no vMix ou áudio virtual (VB-Cable / VoiceMeeter) desconectado.',
    tags: ['windows', 'vb-cable', 'voicemeeter', 'audio sistema', 'captura'],
    steps: [
      'Veja no canto inferior direito do Windows qual dispositivo de áudio está selecionado como saída atual.',
      'No vMix, adicione o input de Audio correspondente a essa saída ou ao cabo virtual utilizado.',
      'Teste reproduzir um som simples no navegador para confirmar o nível chegando no mixer do vMix.',
    ],
  },
];

export const checklistItems: ChecklistItem[] = [
  {
    id: 'check-audio-master',
    label: 'Testar áudio no Master',
    hint: 'Confira níveis e se todos os canais chegam ao Master.',
  },
  {
    id: 'check-fps',
    label: 'Conferir taxa de FPS',
    hint: 'Garanta que câmeras e projeto estão na mesma taxa.',
  },
  {
    id: 'check-upload',
    label: 'Checar upload de internet',
    hint: 'Teste a velocidade de upload antes de iniciar.',
  },
  {
    id: 'check-disco',
    label: 'Verificar espaço em disco para gravação',
    hint: 'Deixe espaço livre suficiente para toda a live.',
  },
];

export const categoryAccent: Record<string, string> = {
  Áudio: 'text-sky-400 border-sky-500/40 bg-sky-500/10',
  'Vídeo / Captura': 'text-violet-400 border-violet-500/40 bg-violet-500/10',
  'Rede / Stream': 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10',
  'Sistema / GPU': 'text-orange-400 border-orange-500/40 bg-orange-500/10',
  'vMix Call': 'text-pink-400 border-pink-500/40 bg-pink-500/10',
};
