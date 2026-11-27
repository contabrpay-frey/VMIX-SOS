/*
# Create vMix SOS database schema (single-tenant, no auth)

1. Purpose
- Persist the vMix SOS quick-reference app's content (problems/troubleshooting,
  how-to guides, pre-live checklist items) and the completion state of the
  checklist, replacing the hardcoded TypeScript arrays and browser localStorage.

2. New Tables
- `problems`
  - `id` (text, primary key) — stable slug identifier (e.g. 'audio-eco-duplicado')
  - `title` (text, not null) — problem headline
  - `category` (text, not null) — one of: Áudio, Vídeo / Captura, Rede / Stream,
    Sistema / GPU, vMix Call
  - `cause` (text, not null) — short explanation of the root cause
  - `steps` (text[], not null default '{}') — ordered list of solution steps
  - `tags` (text[], not null default '{}') — searchable keyword tags
  - `created_at` (timestamptz, default now())
- `guides`
  - `id` (text, primary key) — stable slug identifier (e.g. 'buses-de-audio')
  - `title` (text, not null) — guide headline
  - `category` (text, not null) — one of: Áudio, Vídeo / Interface,
    Operação / Controle, Rede / Saída
  - `purpose` (text, not null) — what the guide accomplishes
  - `steps` (text[], not null default '{}') — ordered list of how-to steps
  - `tags` (text[], not null default '{}') — searchable keyword tags
  - `created_at` (timestamptz, default now())
- `checklist_items`
  - `id` (text, primary key) — stable slug identifier (e.g. 'check-audio-master')
  - `label` (text, not null) — the checklist action label
  - `hint` (text, nullable) — optional helper text
  - `created_at` (timestamptz, default now())
- `checklist_state`
  - `item_id` (text, primary key, references checklist_items(id) ON DELETE CASCADE)
  - `done` (boolean, not null default false) — whether the item is checked off
  - `updated_at` (timestamptz, default now())

3. Security
- This is a single-tenant app with no sign-in screen. The frontend uses the
  anon key for its entire lifetime, so every policy targets `anon, authenticated`
  and allows public/shared CRUD. RLS is enabled on every table.
- `problems`, `guides`, `checklist_items`: full CRUD granted to anon + authenticated.
  These are intentionally shared reference content.
- `checklist_state`: full CRUD granted to anon + authenticated. Completion state is
  shared across all visitors (single-tenant, no per-user isolation).

4. Important notes
- Stable text primary keys (slugs) are used so seed data can reference rows
  idempotently and the frontend can address records by their known IDs.
- The migration is safe to re-run: tables use IF NOT EXISTS, seed inserts use
  ON CONFLICT (id) DO NOTHING so existing rows are preserved, and policies are
  dropped before creation.
*/

-- ---------------------------------------------------------------------------
-- problems
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS problems (
  id text PRIMARY KEY,
  title text NOT NULL,
  category text NOT NULL,
  cause text NOT NULL,
  steps text[] NOT NULL DEFAULT '{}',
  tags text[] NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE problems ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON problems TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_problems" ON problems;
CREATE POLICY "anon_select_problems" ON problems FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_problems" ON problems;
CREATE POLICY "anon_insert_problems" ON problems FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_problems" ON problems;
CREATE POLICY "anon_update_problems" ON problems FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_problems" ON problems;
CREATE POLICY "anon_delete_problems" ON problems FOR DELETE
TO anon, authenticated USING (true);

-- ---------------------------------------------------------------------------
-- guides
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS guides (
  id text PRIMARY KEY,
  title text NOT NULL,
  category text NOT NULL,
  purpose text NOT NULL,
  steps text[] NOT NULL DEFAULT '{}',
  tags text[] NOT NULL DEFAULT '{}',
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE guides ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON guides TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_guides" ON guides;
CREATE POLICY "anon_select_guides" ON guides FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_guides" ON guides;
CREATE POLICY "anon_insert_guides" ON guides FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_guides" ON guides;
CREATE POLICY "anon_update_guides" ON guides FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_guides" ON guides;
CREATE POLICY "anon_delete_guides" ON guides FOR DELETE
TO anon, authenticated USING (true);

-- ---------------------------------------------------------------------------
-- checklist_items
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS checklist_items (
  id text PRIMARY KEY,
  label text NOT NULL,
  hint text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE checklist_items ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON checklist_items TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_checklist_items" ON checklist_items;
CREATE POLICY "anon_select_checklist_items" ON checklist_items FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_checklist_items" ON checklist_items;
CREATE POLICY "anon_insert_checklist_items" ON checklist_items FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_checklist_items" ON checklist_items;
CREATE POLICY "anon_update_checklist_items" ON checklist_items FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_checklist_items" ON checklist_items;
CREATE POLICY "anon_delete_checklist_items" ON checklist_items FOR DELETE
TO anon, authenticated USING (true);

-- ---------------------------------------------------------------------------
-- checklist_state
-- ---------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS checklist_state (
  item_id text PRIMARY KEY REFERENCES checklist_items(id) ON DELETE CASCADE,
  done boolean NOT NULL DEFAULT false,
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE checklist_state ENABLE ROW LEVEL SECURITY;

GRANT SELECT, INSERT, UPDATE, DELETE ON checklist_state TO anon, authenticated;

DROP POLICY IF EXISTS "anon_select_checklist_state" ON checklist_state;
CREATE POLICY "anon_select_checklist_state" ON checklist_state FOR SELECT
TO anon, authenticated USING (true);

DROP POLICY IF EXISTS "anon_insert_checklist_state" ON checklist_state;
CREATE POLICY "anon_insert_checklist_state" ON checklist_state FOR INSERT
TO anon, authenticated WITH CHECK (true);

DROP POLICY IF EXISTS "anon_update_checklist_state" ON checklist_state;
CREATE POLICY "anon_update_checklist_state" ON checklist_state FOR UPDATE
TO anon, authenticated USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "anon_delete_checklist_state" ON checklist_state;
CREATE POLICY "anon_delete_checklist_state" ON checklist_state FOR DELETE
TO anon, authenticated USING (true);

-- ---------------------------------------------------------------------------
-- Seed: problems
-- ---------------------------------------------------------------------------
INSERT INTO problems (id, title, category, cause, steps, tags) VALUES
('audio-eco-duplicado', 'Áudio com eco ou som duplicado (vMix Call)', 'Áudio', 'O áudio da chamada está voltando para o convidado ou indo duas vezes para o Master.', ARRAY[
'Abra o mixer de áudio do canal do convidado (vMix Call).',
'Certifique-se de que o botão M (Master) está ativado, mas verifique a origem do áudio dele.',
'Em Audio Source, mude de Master para Bus A (ou outro Bus exclusivo) e envie para esse Bus apenas o áudio que o convidado precisa ouvir (sem a própria voz dele).',
'Desative o botão verde de fone (Solo) se estiver usando a mesma saída do monitor.'
], ARRAY['vMix Call','eco','som duplicado','master','bus']) ON CONFLICT (id) DO NOTHING;

INSERT INTO problems (id, title, category, cause, steps, tags) VALUES
('tela-preta-captura', 'Tela preta na captura de câmera ou placa', 'Vídeo / Captura', 'Resolução ou taxa de quadros (FPS) incompatível entre a câmera e o input do vMix, ou outro programa segurando a placa.', ARRAY[
'Clique com o botão direito no Input da câmera e selecione Reset.',
'Se continuar preto, clique na engrenagem do Input, aba General, e mude Resolution e Frame Rate de Default para o padrão exato da câmera (ex.: 1920x1080 e 59.94p ou 29.97p).',
'Verifique se o OBS, Zoom ou o software da própria placa não está aberto em segundo plano bloqueando o sinal.'
], ARRAY['Blackmagic','Elgato','NDI','tela preta','captura','fps']) ON CONFLICT (id) DO NOTHING;

INSERT INTO problems (id, title, category, cause, steps, tags) VALUES
('live-travando-frames', 'Live travando, engasgando ou perdendo frames', 'Rede / Stream', 'Bitrate de envio maior que o upload real da internet ou sobrecarga na placa de vídeo (GPU).', ARRAY[
'Olhe no rodapé do vMix: se o ícone de GPU estiver vermelho/alto (>85%), feche prévias desnecessárias ou desative efeitos pesados (como Virtual Sets em 4K).',
'Se o ícone de Stream estiver vermelho/laranja, abra a engrenagem de Stream sem parar a live (se possível) ou reduza o Bitrate na próxima reconexão (ex.: de 6000 kbps para 3500 kbps).',
'Ative a opção Low Latency / Adaptive Bitrate nas configurações de qualidade do stream se a internet estiver oscilando.'
], ARRAY['drop frames','bitrate','gpu','stream','travando']) ON CONFLICT (id) DO NOTHING;

INSERT INTO problems (id, title, category, cause, steps, tags) VALUES
('erro-gpu-d3d', 'Erro de GPU (D3DERR_INVALIDCALL ou vMix fechando sozinho)', 'Sistema / GPU', 'Driver da placa de vídeo desatualizado, superaquecimento ou conflito entre placa integrada (Intel) e dedicada (NVIDIA).', ARRAY[
'Abra as configurações do Windows, Sistema, Tela, Elementos Gráficos.',
'Adicione o vMix64.exe e marque Alto Desempenho (forçando o uso da GPU dedicada).',
'No vMix, vá em Settings, Performance e desative High Input Performance Mode se o erro persistir.'
], ARRAY['gpu','d3d','driver','nvidia','crash','fechando']) ON CONFLICT (id) DO NOTHING;

INSERT INTO problems (id, title, category, cause, steps, tags) VALUES
('audio-dessincronizado', 'Áudio dessincronizado com a imagem (Delay)', 'Áudio', 'Processamento da placa de captura de vídeo demorando mais que a entrada direta da mesa de som.', ARRAY[
'Clique na engrenagem do Input de áudio da mesa de som.',
'Vá até a aba General ou Audio Settings.',
'No campo Audio Delay (ms), adicione entre 100 e 250 ms (milissegundos) e ajuste ouvindo até bater com o movimento da boca.'
], ARRAY['delay','dessincronizado','audio delay','latencia']) ON CONFLICT (id) DO NOTHING;

INSERT INTO problems (id, title, category, cause, steps, tags) VALUES
('ndi-nao-aparece', 'NDI não aparece na lista de inputs ou fica travando', 'Vídeo / Captura', 'Rede Wi-Fi em vez de cabo, firewall bloqueando portas NDI ou versão diferente do NDI Tools/Access Manager.', ARRAY[
'Confirme que o computador transmissor e o do vMix estão na mesma rede e, de preferência, no cabo Ethernet.',
'Abra o NDI Access Manager no PC de origem e confira se o grupo está em Public (ou no mesmo grupo nomeado).',
'Teste desativar temporariamente o firewall ou liberar as portas NDI para ver se o sinal surge no vMix.'
], ARRAY['NDI','access manager','firewall','rede','wi-fi']) ON CONFLICT (id) DO NOTHING;

INSERT INTO problems (id, title, category, cause, steps, tags) VALUES
('vmix-call-sem-retorno', 'Convidado do vMix Call não ouve o retorno ou não consegue entrar', 'vMix Call', 'Navegador bloqueou câmera/microfone, senha/sala errada ou saída de áudio não roteada para a chamada.', ARRAY[
'Peça para o convidado conferir o ícone de cadeado/câmera na barra do navegador (Chrome/Edge) e permitir microfone e câmera.',
'No vMix, abra a configuração do input vMix Call e confira se Audio Source está enviando o mix correto (sem eco/retorno indesejado).',
'Se o convidado estiver em conexão instável, reduza a qualidade de vídeo da chamada para manter o áudio estável.'
], ARRAY['vMix Call','convidado','navegador','retorno','permissao']) ON CONFLICT (id) DO NOTHING;

INSERT INTO problems (id, title, category, cause, steps, tags) VALUES
('gravacao-falhando', 'Gravação falhando ou vídeo corrompido / sem espaço em disco', 'Sistema / GPU', 'Disco de destino lotado, escrita lenta (HD mecânico saturado) ou formato de gravação incompatível com o codec.', ARRAY[
'Pare a gravação com calma se possível e verifique o espaço livre no disco onde o vMix grava (Settings, Recording).',
'Prefira gravar em SSD (NVMe ou SATA) em vez de HD externo lento ou pendrive.',
'Use formatos mais seguros contra queda de energia/travamento (como .mp4 com configurações adequadas ou .avi/MKV conforme seu fluxo de pós-produção).'
], ARRAY['gravacao','disco','ssd','corrompido','espaco']) ON CONFLICT (id) DO NOTHING;

INSERT INTO problems (id, title, category, cause, steps, tags) VALUES
('captura-piscando', 'Placa de captura com imagem piscando ou mudando de resolução sozinha', 'Vídeo / Captura', 'Cabo HDMI frouxo/ruim, sinal da câmera alternando entre 1080p e 1080i, ou HDCP ativo em fonte não permitida.', ARRAY[
'Tranque a saída HDMI da câmera em uma resolução fixa (ex.: 1080p59.94 ou 1080p29.97) em vez de Auto.',
'Teste trocar o cabo HDMI por um certificado de boa qualidade e curta distância.',
'Abra as propriedades do input no vMix e fixe a resolução/FPS em vez de deixar em Default.'
], ARRAY['hdmi','resolucao','hdcp','piscando','captura']) ON CONFLICT (id) DO NOTHING;

INSERT INTO problems (id, title, category, cause, steps, tags) VALUES
('audio-cortando-saturando', 'Áudio cortando, estalando (pop/click) ou saturando no vermelho', 'Áudio', 'Sample rate diferente (ex.: 44.1 kHz vs 48 kHz), buffer de áudio curto demais ou ganho alto demais na entrada.', ARRAY[
'Padronize tudo em 48 kHz (Windows, mesa de som/interface e vMix).',
'Abaixe os ganhos até os medidores do vMix trabalharem na faixa verde/amarela, evitando pico constante no vermelho.',
'Se houver estalos constantes, aumente levemente o buffer de áudio/latência da interface ou revise o cabo/clock digital.'
], ARRAY['sample rate','48khz','buffer','saturando','pop','click']) ON CONFLICT (id) DO NOTHING;

INSERT INTO problems (id, title, category, cause, steps, tags) VALUES
('stream-cai-rtmp', 'Stream cai toda hora ou não conecta no YouTube / Facebook / RTMP', 'Rede / Stream', 'Chave de transmissão (Stream Key) expirada/incorreta, URL errada ou bloqueio de rede/firewall.', ARRAY[
'Gere uma nova chave de stream no painel da plataforma (YouTube/etc.) e cole sem espaços extras no vMix.',
'Confira se a URL do servidor (rtmp://...) está completa e atualizada.',
'Teste o upload real da internet e reduza o bitrate se a conexão estiver oscilando.'
], ARRAY['rtmp','stream key','youtube','facebook','conexao']) ON CONFLICT (id) DO NOTHING;

INSERT INTO problems (id, title, category, cause, steps, tags) VALUES
('transicao-lenta-preset', 'Corte / transição lenta ou preset demorando para carregar', 'Sistema / GPU', 'Muitos inputs pesados abertos (vídeos grandes, browsers/vMix Social, títulos pesados) ou RAM/VRAM no limite.', ARRAY[
'Remova ou desative inputs que não estão em uso naquele momento da live.',
'Reduza resoluções exageradas de imagens/vídeos estáticos que não precisam ser 4K na tela.',
'Reinicie o preset ou o vMix no intervalo adequado se o uso de memória estiver subindo progressivamente.'
], ARRAY['preset','transicao','ram','vram','lento']) ON CONFLICT (id) DO NOTHING;

INSERT INTO problems (id, title, category, cause, steps, tags) VALUES
('legenda-travada', 'Legenda / Lower Third / GT Title não atualiza ou fica travado na tela', 'Vídeo / Captura', 'Campo de texto não vinculado corretamente à fonte de dados (Data Source) ou animação ainda em execução.', ARRAY[
'Abra o título/GT e verifique se os campos de texto estão apontando para a linha/coluna correta do Data Sources.',
'Clique no botão de atualizar/avançar dados ou acione a transição de saída (Overlay / Transition In/Out) novamente.',
'Se o texto vier de planilha/CSV/Google Sheets, confira se o arquivo foi salvo/atualizado e se o intervalo de atualização está ativo.'
], ARRAY['gt title','lower third','legenda','data source','csv']) ON CONFLICT (id) DO NOTHING;

INSERT INTO problems (id, title, category, cause, steps, tags) VALUES
('saida-externa-monitor', 'Saída externa (segundo monitor / projetor / telão) não aparece ou vai para a tela errada', 'Sistema / GPU', 'Modo de exibição do Windows em Duplicar em vez de Estender, ou número de monitor alterado.', ARRAY[
'Pressione Win + P no Windows e deixe em Estender.',
'Vá em Settings, Display no vMix e confirme qual saída (Output 1, Fullscreen, etc.) está atribuída ao monitor correto.',
'Verifique se a resolução e taxa de atualização do monitor secundário são suportadas pela saída configurada.'
], ARRAY['segundo monitor','projetor','display','win p','estender']) ON CONFLICT (id) DO NOTHING;

INSERT INTO problems (id, title, category, cause, steps, tags) VALUES
('replay-instantaneo', 'Replay Instantâneo não marca ou não toca o clipe', 'Sistema / GPU', 'Pasta de gravação do Replay sem espaço/permissão ou câmera não marcada para gravar no Replay.', ARRAY[
'Abra a configuração do Instant Replay e confirme qual câmera está habilitada para captura do replay.',
'Verifique se a pasta configurada para armazenar os clipes tem espaço livre e permissão de escrita.',
'Teste marcar um evento (Mark / Event) e reproduzir manualmente antes de precisar do lance ao vivo.'
], ARRAY['replay','instant replay','clipe','mark','event']) ON CONFLICT (id) DO NOTHING;

INSERT INTO problems (id, title, category, cause, steps, tags) VALUES
('mic-vaza-chamada', 'Mic local do operador / apresentador vaza na chamada ou no fundo', 'Áudio', 'Roteamento incorreto de Bus ou falta de Mix-Minus no canal de retorno.', ARRAY[
'Confira quais canais estão enviados para o Bus usado no retorno/chamada.',
'Garanta que o microfone de quem fala não volte para o próprio ouvido com atraso (eco).',
'Use fone fechado (circumaural) para evitar vazamento do som do monitor para o microfone.'
], ARRAY['mix-minus','bus','vazamento','fone','retorno']) ON CONFLICT (id) DO NOTHING;

INSERT INTO problems (id, title, category, cause, steps, tags) VALUES
('srt-nao-conecta', 'SRT não conecta ou perde pacotes no caminho', 'Rede / Stream', 'Porta bloqueada, IP/porta incorretos, Passphrase errada ou Latency baixa demais para a rota da internet.', ARRAY[
'Confira IP público/local, porta, modo (Caller / Listener) e senha (Passphrase) em ambos os lados.',
'Aumente levemente o valor de Latency (ms) do SRT se houver instabilidade na rota de rede.',
'Garanta que a porta usada esteja liberada no firewall/roteador quando atuar como Listener.'
], ARRAY['srt','passphrase','latency','porta','pacotes']) ON CONFLICT (id) DO NOTHING;

INSERT INTO problems (id, title, category, cause, steps, tags) VALUES
('video-loop-trava', 'Vídeo em loop / MP4 trava ou fica sem som', 'Vídeo / Captura', 'Codec de vídeo difícil de decodificar em tempo real (ex.: H.265/HEVC pesado ou bitrate variável extremo) ou arquivo corrompido.', ARRAY[
'Converta o vídeo para um MP4 com codec H.264 e áudio AAC (48 kHz) com taxa de quadros constante (CFR).',
'Ative ou ajuste o Loop nas propriedades do input de vídeo se ele precisar repetir.',
'Teste reproduzir o arquivo fora do vMix para confirmar que o arquivo não está corrompido.'
], ARRAY['mp4','loop','h264','h265','codec','corrompido']) ON CONFLICT (id) DO NOTHING;

INSERT INTO problems (id, title, category, cause, steps, tags) VALUES
('vmix-congela-abertura', 'vMix congela na tela de abertura ou trava ao abrir um preset específico', 'Sistema / GPU', 'Preset corrompido, input problemático tentando carregar na inicialização ou driver gráfico com bug.', ARRAY[
'Abra o vMix sem carregar o último preset automaticamente ou abra um preset vazio primeiro.',
'Se um preset específico trava ao abrir, abra o arquivo .vmix (ou faça backup dele) e remova/isole inputs externos problemáticos para testar.',
'Atualize ou reverta o driver da GPU caso o travamento tenha começado após atualização do Windows ou da placa.'
], ARRAY['preset','congela','crash','driver','abertura']) ON CONFLICT (id) DO NOTHING;

INSERT INTO problems (id, title, category, cause, steps, tags) VALUES
('audio-sistema-windows', 'Áudio do sistema do Windows não entra no vMix', 'Áudio', 'Saída padrão do Windows diferente da entrada capturada no vMix ou áudio virtual (VB-Cable / VoiceMeeter) desconectado.', ARRAY[
'Veja no canto inferior direito do Windows qual dispositivo de áudio está selecionado como saída atual.',
'No vMix, adicione o input de Audio correspondente a essa saída ou ao cabo virtual utilizado.',
'Teste reproduzir um som simples no navegador para confirmar o nível chegando no mixer do vMix.'
], ARRAY['windows','vb-cable','voicemeeter','audio sistema','captura']) ON CONFLICT (id) DO NOTHING;

-- ---------------------------------------------------------------------------
-- Seed: guides
-- ---------------------------------------------------------------------------
INSERT INTO guides (id, title, category, purpose, steps, tags) VALUES
('buses-de-audio', 'Buses de Áudio (Master, A, B, C... G)', 'Áudio', 'Criar saídas de som separadas (ex.: uma para a live, outra para o retorno do palco e outra exclusiva para convidados do vMix Call).', ARRAY[
'Vá em Settings, Audio Outputs para ativar os Buses extras (A, B, etc.) caso não apareçam no mixer.',
'No mixer de cada canal de áudio, clique nas letras M (Master/Live) ou A / B / C para escolher para onde aquele som vai.',
'Para o som do canal acompanhar automaticamente o corte da câmera, ative o ícone de setas cruzadas (Audio Follow Video) no canal.'
], ARRAY['bus','master','audio follow video','retorno','mix-minus']) ON CONFLICT (id) DO NOTHING;

INSERT INTO guides (id, title, category, purpose, steps, tags) VALUES
('overlays', 'Overlays (Camadas 1 a 4 sobre o vídeo)', 'Vídeo / Interface', 'Colocar logos, legendas (Lower Thirds), placares ou janelas Picture-in-Picture (PiP) por cima da imagem principal sem cortar a câmera.', ARRAY[
'Na parte inferior de cada input, use os botões numerados 1, 2, 3 e 4 para jogar aquele elemento direto no ar como camada (o número 4 fica por cima de todos os outros).',
'Clique em Overlay (no rodapé direito do vMix) para escolher o efeito de entrada/saída (Fade, Slide, Fly) e a duração da transição de cada canal de overlay.'
], ARRAY['overlay','pip','lower third','logo','camada']) ON CONFLICT (id) DO NOTHING;

INSERT INTO guides (id, title, category, purpose, steps, tags) VALUES
('multiview', 'MultiView (Composição de várias telas em um único input)', 'Vídeo / Interface', 'Montar telas divididas (2 ou 3 convidados lado a lado), molduras personalizadas ou colocar um fundo atrás de uma câmera recortada.', ARRAY[
'Crie um input vazio (Add Input, Colour ou uma imagem de fundo).',
'Clique na engrenagem desse input e abra a aba MultiView.',
'Nas camadas 1 a 10, selecione os inputs (câmeras, chamadas, logos) que ficarão dentro da cena e clique em Position para ajustar tamanho, recorte (Crop) e posição na tela.'
], ARRAY['multiview','tela dividida','crop','pip','composicao']) ON CONFLICT (id) DO NOTHING;

INSERT INTO guides (id, title, category, purpose, steps, tags) VALUES
('atalhos-shortcuts', 'Atalhos (Shortcuts) no teclado ou Stream Deck', 'Operação / Controle', 'Automatizar ações com um clique (ex.: entrar legenda, mutar microfone, iniciar gravação ou cortar câmera).', ARRAY[
'Acesse Settings, Shortcuts e clique em Add.',
'Em Key/Control, clique em Find e aperte a tecla ou botão físico desejado.',
'Em Function, escolha a ação (ex.: Cut, OverlayInput1In, AudioOnOff) e selecione o Input correspondente.'
], ARRAY['shortcut','stream deck','atalho','automacao','tecla']) ON CONFLICT (id) DO NOTHING;

INSERT INTO guides (id, title, category, purpose, steps, tags) VALUES
('ndi-output', 'NDI Output (Enviar o sinal do vMix para outro PC ou tela na rede)', 'Rede / Saída', 'Mandar a imagem limpa (sem legendas) ou o programa final pela rede local para outro computador de gravação, telão ou OBS.', ARRAY[
'Clique na engrenagem ao lado do botão External (no rodapé do vMix) e abra Outputs / NDI / SRT.',
'Na linha Output 1 (ou Output 2), clique no botão NDI para deixá-lo verde e escolha a fonte (Output para sinal final ou Preview/Input para sinal limpo).'
], ARRAY['ndi','output','rede','obs','gravacao']) ON CONFLICT (id) DO NOTHING;

INSERT INTO guides (id, title, category, purpose, steps, tags) VALUES
('configuracao-streaming', 'Configuração de Streaming (YouTube, Facebook e RTMP)', 'Rede / Saída', 'Enviar a transmissão ao vivo para uma ou mais plataformas simultaneamente com estabilidade.', ARRAY[
'Clique na engrenagem ao lado do botão Stream no rodapé do vMix.',
'Nas abas 1, 2 ou 3, escolha o destino (YouTube Live, Facebook ou Custom RTMP Server), cole a URL e a chave de transmissão (Stream Key).',
'Em Quality, clique na engrenagem para definir a resolução (ex.: 1920x1080) e o Video Bitrate (use entre 3500 e 6000 kbps para Full HD 30fps, sempre deixando margem de segurança na sua internet de upload).'
], ARRAY['streaming','youtube','facebook','rtmp','bitrate']) ON CONFLICT (id) DO NOTHING;

INSERT INTO guides (id, title, category, purpose, steps, tags) VALUES
('gravacao-multicorder', 'Gravação Principal e MultiCorder (Gravar câmeras isoladas)', 'Operação / Controle', 'Gravar o corte final da live ou capturar cada câmera limpa separadamente para editar depois.', ARRAY[
'Para gravar o sinal final, clique na engrenagem de Record, escolha a pasta em um SSD rápido, selecione o formato (MP4 ou AVI) e o bitrate.',
'Para gravar câmeras isoladas ao mesmo tempo, clique na engrenagem de MultiCorder, marque quais inputs de câmera deseja gravar e defina a pasta de destino.',
'Ative os botões Record e MultiCorder no rodapé antes de iniciar a transmissão.'
], ARRAY['gravacao','record','multicorder','ssd','camera']) ON CONFLICT (id) DO NOTHING;

INSERT INTO guides (id, title, category, purpose, steps, tags) VALUES
('vmix-call-convidados', 'vMix Call (Trazer convidados remotos pelo navegador)', 'Rede / Saída', 'Conectar entrevistados ou palestrantes à distância sem que eles precisem instalar nenhum programa.', ARRAY[
'Clique em Add Input, Video Call, escolha Host a Call e copie o link gerado e a senha de acesso.',
'Envie o link para o convidado abrir no Google Chrome ou Microsoft Edge (no PC ou celular).',
'No input da chamada, clique com o botão direito para ajustar a largura de banda (Video Bandwidth) caso a internet do convidado oscile e defina qual Bus de áudio ele vai ouvir.'
], ARRAY['vmix call','convidado','navegador','remoto','banda']) ON CONFLICT (id) DO NOTHING;

INSERT INTO guides (id, title, category, purpose, steps, tags) VALUES
('chroma-key', 'Chroma Key (Recorte de Fundo Verde ou Azul)', 'Vídeo / Interface', 'Remover o fundo verde atrás do apresentador para colocar cenários virtuais, gráficos ou apresentações.', ARRAY[
'Abra a engrenagem do input da câmera e vá na aba Colour Key.',
'Clique no conta-gotas ao lado de Key Colour e selecione o tom médio do fundo verde na imagem (evite áreas muito escuras ou estouradas de luz).',
'Ajuste os controles deslizantes de Chroma Key Filter e Luma até recortar o contorno sem deixar bordas verdes nos cabelos ou roupas.'
], ARRAY['chroma key','fundo verde','colour key','cenario virtual']) ON CONFLICT (id) DO NOTHING;

INSERT INTO guides (id, title, category, purpose, steps, tags) VALUES
('data-sources', 'Data Sources (Planilhas e textos atualizados ao vivo)', 'Operação / Controle', 'Alimentar placares, nomes de palestrantes, versículos ou preços automaticamente a partir de uma planilha Excel, CSV ou Google Sheets.', ARRAY[
'No menu inferior direito do vMix, clique no ícone de menu (três linhas) e abra Data Sources Manager.',
'Clique no sinal de + para adicionar sua fonte (Excel, CSV ou Google Sheets) e selecione a aba da planilha.',
'Abra a engrenagem do seu título (GT Title), vá na aba Title Editor, clique em Data Source no campo de texto desejado e vincule à coluna correspondente.'
], ARRAY['data source','excel','csv','google sheets','placar','gt title']) ON CONFLICT (id) DO NOTHING;

INSERT INTO guides (id, title, category, purpose, steps, tags) VALUES
('instant-replay', 'Instant Replay (Replay de lances em câmera lenta)', 'Vídeo / Interface', 'Gravar continuamente até 4 câmeras para marcar gols, jogadas ou momentos importantes e reproduzir em câmera lenta na hora.', ARRAY[
'Clique em Add Input, Instant Replay, selecione as câmeras que serão gravadas, a taxa de quadros (FPS) e uma pasta em SSD com bastante espaço livre.',
'Durante a transmissão, clique nos botões de marcação rápida (5s, 10s, 20s) assim que o lance acontecer.',
'Selecione o evento marcado na lista do controlador de Replay e clique em Play Events ajustando o controle deslizante de velocidade (Speed).'
], ARRAY['instant replay','replay','camera lenta','marcacao','ssd']) ON CONFLICT (id) DO NOTHING;

-- ---------------------------------------------------------------------------
-- Seed: checklist_items
-- ---------------------------------------------------------------------------
INSERT INTO checklist_items (id, label, hint) VALUES
('check-audio-master', 'Testar áudio no Master', 'Confira níveis e se todos os canais chegam ao Master.') ON CONFLICT (id) DO NOTHING;

INSERT INTO checklist_items (id, label, hint) VALUES
('check-fps', 'Conferir taxa de FPS', 'Garanta que câmeras e projeto estão na mesma taxa.') ON CONFLICT (id) DO NOTHING;

INSERT INTO checklist_items (id, label, hint) VALUES
('check-upload', 'Checar upload de internet', 'Teste a velocidade de upload antes de iniciar.') ON CONFLICT (id) DO NOTHING;

INSERT INTO checklist_items (id, label, hint) VALUES
('check-disco', 'Verificar espaço em disco para gravação', 'Deixe espaço livre suficiente para toda a live.') ON CONFLICT (id) DO NOTHING;
