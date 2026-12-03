<script setup lang="ts">
import { Shader, Swirl, ChromaFlow, FlutedGlass, FilmGrain } from 'shaders/vue'

const { theme } = useSiteTheme()
const host = useTemplateRef<HTMLDivElement>('host')
const engine = useTemplateRef<InstanceType<typeof Shader>>('engine')
const supported = ref(false)
const ready = ref(false)
const failed = ref(false)
const reduced = ref(false)
const paused = ref(false)
const visible = ref(true)
const tabVisible = ref(true)
const running = computed(() => ready.value && !paused.value && !reduced.value && visible.value && tabVisible.value)
const state = computed(() => failed.value || !supported.value || reduced.value ? 'fallback' : ready.value ? running.value ? 'running' : 'paused' : 'loading')
const colors = computed(() => theme.value === 'dark'
  ? { paper: '#1f2421', surface: '#2d352f', accent: '#e2a088' }
  : { paper: '#f6f4ef', surface: '#e8e6dc', accent: '#a34128' })
let observer: IntersectionObserver | undefined
let motionQuery: MediaQueryList | undefined
function syncPlayback() {
  if (running.value) engine.value?.resume()
  else engine.value?.pause()
}
function onReady() {
  engine.value?.setFrameRateCap(30)
  engine.value?.setResolutionScale(0.75)
  ready.value = true
  syncPlayback()
}
function onUnavailable() {
  failed.value = true
  ready.value = false
}
function onMotion(event: MediaQueryListEvent) {
  reduced.value = event.matches
  ready.value = false
}
function onVisibility() {
  tabVisible.value = document.visibilityState === 'visible'
}
watch(running, syncPlayback)
onErrorCaptured(() => {
  onUnavailable()
  return false
})
onMounted(() => {
  supported.value = 'gpu' in navigator && Boolean(navigator.gpu)
  motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
  reduced.value = motionQuery.matches
  motionQuery.addEventListener('change', onMotion)
  onVisibility()
  document.addEventListener('visibilitychange', onVisibility)
  observer = new IntersectionObserver((entries) => {
    visible.value = entries[0]?.isIntersecting ?? false
  })
  if (host.value) observer.observe(host.value)
})
onBeforeUnmount(() => {
  observer?.disconnect()
  motionQuery?.removeEventListener('change', onMotion)
  document.removeEventListener('visibilitychange', onVisibility)
})
</script>

<template>
  <div
    ref="host"
    class="hero-shader"
    :data-shader-state="state"
  >
    <div
      class="hero-shader-canvas"
      aria-hidden="true"
    >
      <Shader
        v-if="supported && !reduced && !failed"
        ref="engine"
        class="shader-surface"
        disable-telemetry
        color-space="srgb"
        @ready="onReady"
        @unavailable="onUnavailable"
      >
        <Swirl
          :color-a="colors.paper"
          :color-b="colors.surface"
          :detail="1.7"
        />
        <ChromaFlow
          :base-color="colors.paper"
          :down-color="colors.accent"
          :left-color="colors.accent"
          :right-color="colors.accent"
          :up-color="colors.accent"
          :momentum="13"
          :radius="3.5"
        />
        <FlutedGlass
          :aberration="0.61"
          :angle="31"
          :frequency="8"
          :highlight="0.12"
          :highlight-softness="0"
          :light-angle="-90"
          :refraction="4"
          shape="rounded"
          :softness="1"
          :speed="0.15"
        />
        <FilmGrain :strength="0.05" />
      </Shader>
    </div>
    <button
      v-if="ready && !reduced"
      type="button"
      class="shader-pause"
      :aria-pressed="paused"
      @click="paused = !paused"
    >
      <span aria-hidden="true">{{ paused ? '▷' : 'Ⅱ' }}</span>{{ paused ? 'Lanjutkan animasi' : 'Jeda animasi' }}
    </button>
  </div>
</template>
