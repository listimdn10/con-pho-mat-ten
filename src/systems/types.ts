export type Learn = "pt" | "zh";
/** tiếng Bồ Brazil hay tiếng Bồ của Bồ Đào Nha */
export type PtKind = "br" | "pt";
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

export type AreaId = "town" | "shop_hoa" | "shop_son" | "cafe_bo" | "school" | "shop_home" | "room";

/** `area`: nơi bước này diễn ra, mặc định là ngoài phố. Người chơi đang ở chỗ khác thì game dẫn tới cửa trước. */
export type Step = { area?: AreaId } & (
  | { type: "say"; lines: string[] }
  | { type: "name"; object: string }
  | { type: "talk"; npc: string; lines: string[]; goal?: string }
  | { type: "event"; event: "sender" | "chase" | "cat_down" | "try_big" | "cook" | "corner" | "clock" | "signs" | "lesson" | "window" | "reunite" | "ahead" | "lips" | "ears" | "dogbow" | "show" | "light" | "stuck" | "photo" | "storm" | "dark" | "chain" | "dawn" | "found" | "call" | "turn" | "christen" | "bloom" | "home" | "finale" }
  /** đêm mưa: nhớ lại một từ đã học để thắp ngọn đèn thứ `n` */
  | { type: "lamp"; n: number }
  /** kéo món đồ vào phòng rồi nói nó nằm ở đâu */
  | { type: "place"; item: "lamp" | "rug" | "blanket" | "dog_bed" }
  /** dog: chỗ cún ngồi ì, nói đúng thì nó chạy lại. near: chỗ phải đứng để nói. known: bỏ bước nghe và nhớ. */
  | { type: "speak"; line: string; dog?: [number, number]; near?: [number, number]; /** quay mặt về đâu khi nói */ face?: [number, number]; goal?: string; known?: boolean }
  /** nói `line` với người bán, nghe trả lời rồi trả tiền; `bargain`: được chọn xin bớt hay trả đủ */
  | { type: "buy"; stall: string; line: string; known?: boolean; reply: string[]; price: number; bargain?: { line: string; reply: string[]; price: number } }
  | { type: "follow"; trail: string }
  | { type: "choose"; choice: "shirt" }
);

export interface Chapter {
  id: string;
  chapter: number;
  onColored?: { count: number; color: string };
  steps: Step[];
}
