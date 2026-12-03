<template>
  <div class="site-shell">
    <a
      class="skip-link"
      href="#main"
    >Lewati ke konten</a>
    <AppHeader />
    <main
      id="main"
      tabindex="-1"
    >
      <slot />
    </main>
    <AppFooter />
  </div>
</template>
