<script setup>
import { ref, provide, onMounted } from 'vue'
import { supabase } from './supabase'
import AnalyseGranulo from './views/AnalyseGranulo.vue'
import Login from './views/Login.vue'

const session = ref(null)
const pret = ref(false)

// Utilisateur connecté → édition autorisée.
provide('peutEditer', ref(true))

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
        <span class="gx-user" :title="session.user && session.user.email">{{ session.user && session.user.email }}</span>
        <button class="gx-logout" @click="seDeconnecter">Déconnexion</button>
      </div>
      <AnalyseGranulo />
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
.gx-bar { display: flex; align-items: center; justify-content: flex-end; gap: 12px; margin-bottom: 6px; }
.gx-user { font-size: 12px; color: #64748b; font-weight: 600; max-width: 220px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.gx-logout { font-size: 12px; font-weight: 700; color: #6d28d9; background: #fff; border: 1px solid #ddd0f7; border-radius: 9px; padding: 6px 12px; cursor: pointer; }
.gx-logout:hover { background: #efe7fe; }
@media (max-width: 640px) { .gx-main { padding: 12px 14px 40px; } }
</style>
