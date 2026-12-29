import { defineConfig } from "vite";

// base tương đối: chạy được dưới mọi tên repo trên GitHub Pages.
export default defineConfig({
  base: "./",
  // Quét định kỳ thay cho inotify: máy dev dễ hết hạn mức theo dõi file (ENOSPC).
  server: { watch: { usePolling: true, interval: 500 } },
  build: {
    target: "es2022",
    chunkSizeWarningLimit: 900,
    rollupOptions: { input: { main: "index.html", mic: "mic.html" } },
  },
});
