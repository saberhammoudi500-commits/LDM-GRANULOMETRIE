<script setup>
import { ref, provide, onMounted, watch } from 'vue'
import { supabase } from './supabase'
import AnalyseGranulo from './views/AnalyseGranulo.vue'
import Login from './views/Login.vue'

const session = ref(null)
const pret = ref(false)

// Utilisateur connecté → édition autorisée.
provide('peutEditer', ref(true))

// ---- Thème clair / sombre + zoom (mémorisés sur l'appareil) ----
const theme = ref(localStorage.getItem('ldm-theme') || 'light')
const ZOOMS = [0.7, 0.8, 0.9, 1, 1.1, 1.2, 1.3]
const zoom = ref(parseFloat(localStorage.getItem('ldm-zoom')) || 1)
provide('theme', theme)
watch(theme, v => { localStorage.setItem('ldm-theme', v); document.documentElement.setAttribute('data-theme', v) }, { immediate: true })
watch(zoom, v => localStorage.setItem('ldm-zoom', String(v)))
function toggleTheme() { theme.value = theme.value === 'dark' ? 'light' : 'dark' }
function zoomMinus() { const i = ZOOMS.indexOf(zoom.value); zoom.value = i > 0 ? ZOOMS[i - 1] : ZOOMS[0] }
function zoomPlus() { const i = ZOOMS.indexOf(zoom.value); zoom.value = (i >= 0 && i < ZOOMS.length - 1) ? ZOOMS[i + 1] : ZOOMS[ZOOMS.length - 1] }

onMounted(async () => {
  const res = await supabase.auth.getSession()
  session.value = res.data.session
  pret.value = true
  supabase.auth.onAuthStateChange((_e, s) => { session.value = s })
})

async function seDeconnecter() {
  await supabase.auth.signOut()
  session.value = null
}
</script>

<template>
  <div class="gx-shell">
    <div v-if="!pret" class="gx-boot">Chargement…</div>
    <Login v-else-if="!session" />
    <main v-else class="gx-main">
      <div class="gx-bar">
        <div class="gx-ctrl">
          <button class="gx-theme" @click="toggleTheme" :title="theme === 'dark' ? 'Passer en clair' : 'Passer en sombre'">
            <span v-if="theme === 'dark'">☀️ Clair</span><span v-else>🌙 Sombre</span>
          </button>
          <div class="gx-zoom">
            <button @click="zoomMinus" title="Réduire l'affichage">A−</button>
            <span class="z">{{ Math.round(zoom * 100) }} %</span>
            <button @click="zoomPlus" title="Agrandir l'affichage">A+</button>
          </div>
        </div>
        <span class="gx-sp"></span>
        <span class="gx-user" :title="session.user && session.user.email">{{ session.user && session.user.email }}</span>
        <button class="gx-logout" @click="seDeconnecter">Déconnexion</button>
      </div>
      <div class="gx-zoomwrap" :style="{ zoom }">
        <AnalyseGranulo />
      </div>
    </main>
  </div>
</template>

<style>
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; }
body {
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
  background: #f1f0f7;
  color: #1b2733;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}
#app { min-height: 100vh; }
.gx-shell { min-height: 100vh; background: #f1f0f7; }
.gx-boot { padding: 40px; color: #64748b; font-size: 14px; }
.gx-main { max-width: 1180px; margin: 0 auto; padding: 14px 20px 56px; }
.gx-bar { display: flex; align-items: center; gap: 12px; margin-bottom: 8px; }
.gx-sp { flex: 1; }
.gx-ctrl { display: flex; align-items: center; gap: 10px; }
.gx-theme { font-size: 12.5px; font-weight: 750; color: #475569; background: #fff; border: 1px solid #ddd0f7; border-radius: 999px; padding: 6px 13px; cursor: pointer; }
.gx-theme:hover { border-color: #c4b2f5; }
.gx-zoom { display: flex; align-items: center; background: #fff; border: 1px solid #ddd0f7; border-radius: 10px; overflow: hidden; }
.gx-zoom button { border: 0; background: none; padding: 6px 11px; font-size: 13px; font-weight: 800; color: #475569; cursor: pointer; }
.gx-zoom button:hover { background: #f3f0fc; }
.gx-zoom .z { padding: 6px 10px; font-size: 12px; font-weight: 800; color: #6d28d9; border-left: 1px solid #ddd0f7; border-right: 1px solid #ddd0f7; min-width: 54px; text-align: center; font-variant-numeric: tabular-nums; }
.gx-user { font-size: 12px; color: #64748b; font-weight: 600; max-width: 220px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gx-logout { font-size: 12px; font-weight: 700; color: #6d28d9; background: #fff; border: 1px solid #ddd0f7; border-radius: 9px; padding: 6px 12px; cursor: pointer; }
.gx-logout:hover { background: #efe7fe; }
@media (max-width: 640px) { .gx-main { padding: 12px 14px 40px; } .gx-user { display: none; } }

/* ============ THÈME SOMBRE ============ */
html[data-theme="dark"] body,
html[data-theme="dark"] .gx-shell { background: #141220; color: #e7e3f2; }
html[data-theme="dark"] .gx-boot { color: #a99fc4; }
html[data-theme="dark"] .gx-theme { background: #1e1b2e; color: #d8d0ee; border-color: #332d47; }
html[data-theme="dark"] .gx-zoom { background: #1e1b2e; border-color: #332d47; }
html[data-theme="dark"] .gx-zoom button { color: #d8d0ee; }
html[data-theme="dark"] .gx-zoom button:hover { background: #262137; }
html[data-theme="dark"] .gx-zoom .z { color: #c4b2fb; border-color: #332d47; }
html[data-theme="dark"] .gx-user { color: #a99fc4; }
html[data-theme="dark"] .gx-logout { background: #1e1b2e; color: #c4b2fb; border-color: #332d47; }

/* vue Granulo */
html[data-theme="dark"] .gr-page { color: #e7e3f2; }
/* surfaces (fonds clairs → sombre) */
html[data-theme="dark"] .gr-page .card,
html[data-theme="dark"] .gr-charger-list,
html[data-theme="dark"] .gr-cmp-item,
html[data-theme="dark"] .gr-cmp-clear,
html[data-theme="dark"] .gr-dlg,
html[data-theme="dark"] .gr-bubble,
html[data-theme="dark"] .gr-page .btn.ghost,
html[data-theme="dark"] .gr-page .annul,
html[data-theme="dark"] .gr-import-modal { background: #1e1b2e !important; border-color: #332d47 !important; color: #d8d0ee !important; }
/* fenêtre d'import */
html[data-theme="dark"] .gr-import-drop { background: #241f36 !important; border-color: #5b4b86 !important; color: #c4b2fb !important; }
html[data-theme="dark"] .gr-import-drop .s { color: #a99fc4 !important; }
html[data-theme="dark"] .gr-import-more { background: #181525 !important; color: #a99fc4 !important; }
html[data-theme="dark"] .gr-import-masse { background: #241f36 !important; color: #c4b2fb !important; }
html[data-theme="dark"] .gr-import-prev { border-color: #332d47 !important; }
html[data-theme="dark"] .gr-import-hint { color: #a99fc4 !important; }
/* titres / textes foncés → clairs */
html[data-theme="dark"] .gr-page .card-title,
html[data-theme="dark"] .gr-page h2,
html[data-theme="dark"] .gr-page h3,
html[data-theme="dark"] .gr-tbl td,
html[data-theme="dark"] .gr-d b,
html[data-theme="dark"] .gr-f span { color: #efeaff !important; }
html[data-theme="dark"] .gr-page { --xx: 0; }
/* champs de saisie */
html[data-theme="dark"] .gr-page input,
html[data-theme="dark"] .gr-page select,
html[data-theme="dark"] .gr-in,
html[data-theme="dark"] .gr-tap-v { background: #141220 !important; color: #e7e3f2 !important; border-color: #3d365a !important; }
html[data-theme="dark"] .gr-page input[type="date"] { color-scheme: dark; }
/* tableaux */
html[data-theme="dark"] .gr-tbl th { color: #a99fc4 !important; border-color: #332d47 !important; }
html[data-theme="dark"] .gr-tbl td { border-color: #262137 !important; }
html[data-theme="dark"] .gr-tbl tr.somme td { background: #0f0d18 !important; color: #efeaff !important; }
html[data-theme="dark"] .gr-tbl td.reten { background: #241f36 !important; }
/* le graphique reste sur fond clair pour rester lisible */
html[data-theme="dark"] .gr-svg { background: #f6f5fc !important; border-radius: 10px; }
/* muted / secondaires */
html[data-theme="dark"] .gr-page .muted,
html[data-theme="dark"] .gr-page .sub,
html[data-theme="dark"] .gr-sub,
html[data-theme="dark"] .gr-hint { color: #a99fc4 !important; }
.gx-zoomwrap { }
</style>
