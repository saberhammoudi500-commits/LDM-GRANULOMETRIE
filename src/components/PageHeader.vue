<script setup>
import { computed } from 'vue'

// Palette d'accents par page (cohérente avec le tableau de bord)
const TONES = {
  teal: '#0f766e', indigo: '#4338ca', amber: '#b45309', blue: '#2563eb',
  green: '#059669', violet: '#7c3aed', slate: '#475569', rose: '#be123c', cyan: '#0891b2'
}
const props = defineProps({
  title: { type: String, required: true },
  subtitle: { type: String, default: '' },
  tone: { type: String, default: 'teal' } // clé de TONES ou hex direct
})
const accent = computed(() => TONES[props.tone] || props.tone)
</script>

<template>
  <header class="page-header">
    <div class="ph-left">
      <h1 class="ph-title">
        <svg class="ph-logo" viewBox="0 0 512 512" aria-hidden="true">
          <defs>
            <linearGradient id="phLogoBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#a855f7"/>
              <stop offset="1" stop-color="#7c3aed"/>
            </linearGradient>
          </defs>
          <rect x="0" y="0" width="512" height="512" rx="116" fill="url(#phLogoBg)"/>
          <g fill="#fff">
            <rect x="120" y="300" width="46" height="72" rx="12"/>
            <rect x="178" y="248" width="46" height="124" rx="12"/>
            <rect x="236" y="176" width="46" height="196" rx="12"/>
            <rect x="294" y="236" width="46" height="136" rx="12"/>
            <rect x="352" y="292" width="46" height="80" rx="12"/>
          </g>
          <path d="M133 268 Q201 150 259 150 Q333 150 379 262" fill="none" stroke="#e9d5ff" stroke-width="12" stroke-linecap="round" opacity="0.9"/>
          <line x1="104" y1="388" x2="408" y2="388" stroke="#fff" stroke-width="14" stroke-linecap="round"/>
        </svg>
        <span class="ph-ttl">{{ title }}</span>
      </h1>
      <p v-if="subtitle" class="ph-sub">{{ subtitle }}</p>
    </div>
    <div class="ph-actions"><slot /></div>
  </header>
</template>

<style scoped>
.page-header { display: flex; justify-content: space-between; align-items: flex-end; gap: 16px; flex-wrap: wrap; margin: 4px 0 20px; }
.ph-title { margin: 0; font-size: 26px; font-weight: 800; letter-spacing: -0.02em; display: flex; align-items: center; line-height: 1.1; }
.ph-logo { width: 42px; height: 42px; margin-right: 13px; flex-shrink: 0; border-radius: 11px; box-shadow: 0 2px 6px rgba(124,58,237,.28); }
.ph-ttl { min-width: 0; }
.ph-sub { margin: 6px 0 0; color: #64748b; font-size: 14px; max-width: 900px; }
.ph-actions { display: flex; align-items: flex-end; gap: 12px; }
.ph-actions :deep(select) { font-size: 14px; padding: 8px 13px; border: 1px solid #cbd5e1; border-radius: 9px; background: #fff; font-weight: 600; color: #1b2733; cursor: pointer; min-width: 110px; }
html[data-theme="sombre"] .ph-sub { color: #94a3b8; }
@media (max-width: 640px) { .ph-title { font-size: 22px; } .ph-logo { width: 36px; height: 36px; border-radius: 9px; } }
</style>
