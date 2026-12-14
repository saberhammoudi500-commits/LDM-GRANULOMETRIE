import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// Pré-configuré pour le dépôt GitHub : LDM-GRANULO
// → site servi sous https://<compte>.github.io/LDM-GRANULO/
// ⚠️ Si tu crées le dépôt sous un AUTRE nom, change UNIQUEMENT cette ligne.
export default defineConfig({
  plugins: [vue()],
    base: '/LDM-GRANULOMETRIE/',
})
