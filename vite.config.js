import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';
import { attachAskApi } from './server/ask.js';

function geminiAskPlugin() {
  return {
    name: 'gemini-ask',
    configureServer(server) {
      attachAskApi(server.middlewares);
    },
    configurePreviewServer(server) {
      attachAskApi(server.middlewares);
    },
  };
}

// base './' + single-file build: dist/index.html works from any folder,
// on any static host, with Live Server, and even when opened by double-click (file://).
// Live Gemini answers need the Vite middleware or `npm start`.
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  if (env.GEMINI_API_KEY) process.env.GEMINI_API_KEY = env.GEMINI_API_KEY;
  if (env.GEMINI_MODEL) process.env.GEMINI_MODEL = env.GEMINI_MODEL;

  return {
    base: './',
    plugins: [react(), geminiAskPlugin(), viteSingleFile()],
  };
});
