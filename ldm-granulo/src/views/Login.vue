<script setup>
import { ref } from 'vue'
import { supabase } from '../supabase'

const mode = ref('login')        // 'login' | 'signup'
const email = ref('')
const password = ref('')
const password2 = ref('')
const erreur = ref('')
const info = ref('')
const occupe = ref(false)

function basculer() {
  mode.value = mode.value === 'login' ? 'signup' : 'login'
  erreur.value = ''; info.value = ''; password2.value = ''
}

async function seConnecter() {
  erreur.value = ''; info.value = ''
  if (!email.value.trim() || !password.value) { erreur.value = 'E-mail et mot de passe requis.'; return }
  occupe.value = true
  const res = await supabase.auth.signInWithPassword({ email: email.value.trim(), password: password.value })
  occupe.value = false
  if (res.error) {
    erreur.value = res.error.message === 'Invalid login credentials'
      ? 'E-mail ou mot de passe incorrect.'
      : (res.error.message === 'Email not confirmed'
        ? 'Compte non confirmé — vérifie ta boîte mail et clique le lien de confirmation.'
        : res.error.message)
    return
  }
}

async function creerCompte() {
  erreur.value = ''; info.value = ''
  const mail = email.value.trim()
  if (!mail || !password.value) { erreur.value = 'E-mail et mot de passe requis.'; return }
  if (password.value.length < 6) { erreur.value = 'Le mot de passe doit faire au moins 6 caractères.'; return }
  if (password.value !== password2.value) { erreur.value = 'Les deux mots de passe ne correspondent pas.'; return }
  occupe.value = true
  const res = await supabase.auth.signUp({
    email: mail,
    password: password.value,
    options: { emailRedirectTo: window.location.origin + import.meta.env.BASE_URL },
  })
  occupe.value = false
  if (res.error) {
    erreur.value = /already registered|already exists/i.test(res.error.message)
      ? 'Un compte existe déjà avec cet e-mail — connecte-toi.'
      : res.error.message
    return
  }
  if (res.data && res.data.session) return
  info.value = 'Compte créé ✅ — un e-mail de confirmation t\'a été envoyé. Clique le lien, puis connecte-toi.'
  mode.value = 'login'; password2.value = ''
}

function valider() { mode.value === 'login' ? seConnecter() : creerCompte() }
</script>

<template>
  <div class="lg-wrap">
    <div class="lg-card">
      <svg class="lg-logo" viewBox="0 0 512 512" aria-hidden="true">
        <defs>
          <linearGradient id="lgBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#a855f7" />
            <stop offset="1" stop-color="#7c3aed" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="512" height="512" rx="116" fill="url(#lgBg)" />
        <g fill="#fff">
          <rect x="120" y="300" width="46" height="72" rx="12" />
          <rect x="178" y="248" width="46" height="124" rx="12" />
          <rect x="236" y="176" width="46" height="196" rx="12" />
          <rect x="294" y="236" width="46" height="136" rx="12" />
          <rect x="352" y="292" width="46" height="80" rx="12" />
        </g>
        <path d="M133 268 Q201 150 259 150 Q333 150 379 262" fill="none" stroke="#e9d5ff" stroke-width="12" stroke-linecap="round" opacity="0.9" />
        <line x1="104" y1="388" x2="408" y2="388" stroke="#fff" stroke-width="14" stroke-linecap="round" />
      </svg>
      <h1>Granulométrie &amp; densité</h1>
      <p class="lg-sub">{{ mode === 'login' ? "Connecte-toi pour accéder à l'outil." : 'Crée ton compte pour accéder à l\'outil.' }}</p>

      <label>E-mail
        <input v-model="email" type="email" autocomplete="username" placeholder="ton@email.com" @keyup.enter="valider" />
      </label>
      <label>Mot de passe
        <input v-model="password" type="password" :autocomplete="mode === 'login' ? 'current-password' : 'new-password'" placeholder="••••••••" @keyup.enter="valider" />
      </label>
      <label v-if="mode === 'signup'">Confirme le mot de passe
        <input v-model="password2" type="password" autocomplete="new-password" placeholder="••••••••" @keyup.enter="valider" />
      </label>

      <p v-if="erreur" class="lg-err">{{ erreur }}</p>
      <p v-if="info" class="lg-info">{{ info }}</p>

      <button class="lg-btn" :disabled="occupe" @click="valider">
        {{ occupe ? 'Patiente…' : (mode === 'login' ? 'Se connecter' : 'Créer mon compte') }}
      </button>

      <p class="lg-switch">
        <template v-if="mode === 'login'">Pas encore de compte ? <button type="button" @click="basculer">Créer un compte</button></template>
        <template v-else>Déjà un compte ? <button type="button" @click="basculer">Se connecter</button></template>
      </p>
    </div>
  </div>
</template>

<style scoped>
.lg-wrap { min-height: 100vh; display: flex; align-items: center; justify-content: center; padding: 24px; background: #f1f0f7; }
.lg-card { background: #fff; border: 1px solid #e7e3f2; border-radius: 18px; padding: 32px 28px; width: 380px; max-width: 100%; box-shadow: 0 16px 44px rgba(124, 58, 237, .12); text-align: center; }
.lg-logo { width: 60px; height: 60px; border-radius: 15px; box-shadow: 0 4px 12px rgba(124, 58, 237, .28); }
.lg-card h1 { font-size: 18px; font-weight: 850; letter-spacing: -.02em; margin: 14px 0 4px; color: #0f172a; }
.lg-sub { font-size: 12.5px; color: #64748b; font-weight: 600; margin: 0 0 20px; }
.lg-card label { display: flex; flex-direction: column; gap: 5px; text-align: left; font-size: 11.5px; font-weight: 700; color: #475569; margin-bottom: 12px; }
.lg-card input { font-size: 14px; padding: 10px 12px; border: 1px solid #ddd6ec; border-radius: 10px; color: #0f172a; }
.lg-card input:focus { outline: 2px solid #7c3aed; outline-offset: 0; border-color: #7c3aed; }
.lg-err { background: #fde3e3; color: #991b1b; font-size: 12.5px; font-weight: 650; padding: 8px 11px; border-radius: 9px; margin: 2px 0 12px; text-align: left; }
.lg-info { background: #efe7fe; color: #6d28d9; font-size: 12.5px; font-weight: 650; padding: 8px 11px; border-radius: 9px; margin: 2px 0 12px; text-align: left; }
.lg-btn { width: 100%; font-size: 14px; font-weight: 750; border: none; border-radius: 11px; padding: 12px; cursor: pointer; background: linear-gradient(135deg, #a855f7, #7c3aed); color: #fff; }
.lg-btn:disabled { opacity: .6; cursor: default; }
.lg-switch { font-size: 12px; color: #64748b; font-weight: 600; margin: 16px 0 0; }
.lg-switch button { background: none; border: none; color: #6d28d9; font-weight: 800; cursor: pointer; font-size: 12px; padding: 0; text-decoration: underline; }
</style>
