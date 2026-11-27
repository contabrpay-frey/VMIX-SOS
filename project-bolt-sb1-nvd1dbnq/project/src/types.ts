export type Category =
  | 'Áudio'
  | 'Vídeo / Captura'
  | 'Rede / Stream'
  | 'Sistema / GPU'
  | 'vMix Call';

export type GuideCategory =
  | 'Áudio'
  | 'Vídeo / Interface'
  | 'Operação / Controle'
  | 'Rede / Saída';

export interface Problem {
  id: string;
  title: string;
  category: Category;
  cause: string;
  steps: string[];
  tags: string[];
}

export interface GuideCard {
  id: string;
  title: string;
  category: GuideCategory;
  purpose: string;
  steps: string[];
  tags: string[];
}

export interface ChecklistItem {
  id: string;
  label: string;
  hint?: string;
}
