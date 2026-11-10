<script setup lang="ts">
type FormState = 'idle' | 'loading' | 'success' | 'error'
const state = ref<FormState>('idle')
const form = reactive({ name: '', email: '', company: '', type: '', message: '' })
const errors = ref<Record<string, string>>({})
watch(form, () => {
  if (state.value === 'success' || state.value === 'error') state.value = 'idle'
})
const feedback = useTemplateRef<HTMLElement>('feedback')
const formElement = useTemplateRef<HTMLFormElement>('formElement')
let loadingTimer: ReturnType<typeof setTimeout> | undefined
let rejectPending: (() => void) | undefined
onBeforeUnmount(() => { clearTimeout(loadingTimer); rejectPending?.() })
async function submit() {
  if (state.value === 'loading') return
  errors.value = {}
  if (!form.name.trim()) errors.value.name = 'Masukkan nama Anda.'
  if (!form.email.trim()) errors.value.email = 'Masukkan alamat email Anda.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.value.email = 'Gunakan format email yang benar, misalnya nama@perusahaan.com.'
  if (!form.message.trim()) errors.value.message = 'Tuliskan pesan Anda.'
  if (Object.keys(errors.value).length) {
    state.value = 'idle'
    await nextTick()
    formElement.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus()
    return
  }
  state.value = 'loading'
  try {
    // TODO: Hubungkan endpoint pengiriman dan kebijakan privasi resmi sebelum publikasi.
    // Pratinjau tidak mengirim permintaan jaringan atau menyimpan data pengunjung.
    await new Promise<void>((resolve, reject) => {
      rejectPending = () => reject(new Error('Pratinjau dibatalkan'))
      loadingTimer = setTimeout(resolve, 450)
    })
    state.value = 'success'
  } catch { state.value = 'error' }
  finally { rejectPending = undefined; await nextTick(); feedback.value?.focus() }
}
</script>
<template>
  <div class="contact-form-wrap">
    <div class="integration-notice"><strong>Pratinjau formulir</strong><p>Backend belum terhubung. Isian hanya diperiksa di browser, tidak dikirim atau disimpan.</p></div>
    <form ref="formElement" class="contact-form" novalidate :aria-busy="state === 'loading'" @submit.prevent="submit">
      <fieldset :disabled="state === 'loading'">
      <p class="form-required">Field bertanda * wajib diisi.</p>
      <div class="form-pair"><div class="form-field"><label for="contact-name">Nama <span aria-hidden="true">*</span></label><input id="contact-name" v-model="form.name" name="name" autocomplete="name" maxlength="120" required :aria-invalid="!!errors.name" :aria-describedby="errors.name ? 'name-error' : undefined"><p v-if="errors.name" id="name-error" class="field-error">{{ errors.name }}</p></div><div class="form-field"><label for="contact-email">Email <span aria-hidden="true">*</span></label><input id="contact-email" v-model="form.email" type="email" name="email" autocomplete="email" maxlength="254" required :aria-invalid="!!errors.email" :aria-describedby="errors.email ? 'email-error' : undefined"><p v-if="errors.email" id="email-error" class="field-error">{{ errors.email }}</p></div></div>
      <div class="form-pair"><div class="form-field"><label for="contact-company">Perusahaan <span class="optional">(opsional)</span></label><input id="contact-company" v-model="form.company" name="company" autocomplete="organization" maxlength="160"></div><div class="form-field"><label for="contact-type">Jenis pertanyaan <span class="optional">(opsional)</span></label><select id="contact-type" v-model="form.type" name="type"><option value="">Pilih jenis pertanyaan</option><option value="project">Rencana proyek</option><option value="partnership">Kemitraan</option><option value="general">Pertanyaan umum</option><option value="other">Lainnya</option></select></div></div>
      <div class="form-field"><label for="contact-message">Pesan <span aria-hidden="true">*</span></label><textarea id="contact-message" v-model="form.message" name="message" rows="6" maxlength="8000" required :aria-invalid="!!errors.message" :aria-describedby="errors.message ? 'message-error' : undefined" placeholder="Apa yang ingin Anda diskusikan?"></textarea><p v-if="errors.message" id="message-error" class="field-error">{{ errors.message }}</p></div>
      </fieldset>
      <p class="form-privacy">Jangan sertakan informasi sensitif dalam pratinjau ini. Kebijakan privasi dan persetujuan penggunaan data perlu ditetapkan sebelum formulir pengiriman diaktifkan.</p>
      <button class="button" type="submit" :disabled="state === 'loading'">{{ state === 'loading' ? 'Memeriksa isian…' : 'Periksa isian (pratinjau)' }}<span v-if="state !== 'loading'" aria-hidden="true">↗</span></button>
      <div aria-live="polite" aria-atomic="true"><div v-if="state === 'success' || state === 'error'" ref="feedback" tabindex="-1" :class="['form-feedback', { 'feedback-error': state === 'error' }]"><strong>{{ state === 'success' ? 'Isian valid. Pesan belum dikirim.' : 'Pemeriksaan isian gagal.' }}</strong><p>{{ state === 'success' ? 'Pratinjau selesai. Formulir belum terhubung ke backend, sehingga Goena Labs belum menerima pesan Anda.' : 'Silakan coba lagi. Pesan Anda belum dikirim.' }}</p></div></div>
    </form>
  </div>
</template>
