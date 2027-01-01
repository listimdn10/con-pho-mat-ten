import { useVoices } from "./systems/voice";
import "@fontsource/be-vietnam-pro/500.css";
import "@fontsource/be-vietnam-pro/600.css";
import "@fontsource/be-vietnam-pro/700.css";
import "./style.css";
import { Game } from "./game";
import { WORDS, setPtKind } from "./systems/content";
import { Store } from "./systems/store";
import { $, setUiLang, t } from "./ui/dom";
import { startScreen } from "./ui/dialogs";

const store = new Store((id) => WORDS.has(id));
setUiLang(store.data.ui);
useVoices(store.data.voices);
setPtKind(store.data.ptKind);
$("load").textContent = t("loading");

// nhường một khung hình để dòng "Đang dựng phố" kịp hiện
requestAnimationFrame(() => setTimeout(async () => {
  let game: Game;
  try {
    game = new Game(store);
  } catch (e) {
    $("load").textContent = t("noWebgl");
    throw e;
  }
  $("load").remove();
  if (import.meta.env.DEV || new URLSearchParams(location.search).has("debug")) Object.assign(window, { game });
  await startScreen(store);
  await game.play();
}));
