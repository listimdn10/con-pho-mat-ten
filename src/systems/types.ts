export type Learn = "pt" | "zh";
export type Lang = "vi" | Learn;

export interface Word {
  id: string;
  area: string;
  vi: string;
  pt: { article: string; word: string; read: string };
  zh: { word: string; py: string; measure?: string; measurePy?: string };
  example: { vi: string; pt: [string, string][]; zh: [string, string][] };
}

export interface Line {
  id: string;
  speaker: string;
  mode: "say" | "speak";
  vi: string;
  pt: string;
  zh: string;
  py: string;
  accept?: Partial<Record<Learn, string[]>>;
  /** mã câu làm đáp án sai riêng, nếu cần */
  wrong?: string[];
}

export type Step =
  | { type: "say"; lines: string[] }
  | { type: "name"; object: string }
  | { type: "talk"; npc: string; lines: string[] }
  | { type: "event"; event: "sender" }
  | { type: "speak"; line: string; dog?: "stay" };

export interface Chapter {
  id: string;
  chapter: number;
  onColored?: { count: number; color: string };
  steps: Step[];
}
