<template>
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
  <CookieModal />
</template>

<script setup lang="ts">

useHead({
  meta: [
    { name: 'description', content: 'Lineage 2 FULL PVP, Eventos bonificados, Comunidade ativa, Conteúdos nostálgicos)' }
  ],
})

</script>

<style>
html {
  @apply !bg-[#01131F];
  scroll-behavior: smooth;
}

h1, h2, h3, h4, h5, h6, .special-gothic {
  font-family: "Special Gothic Expanded One", 'Lucida Sans', 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif;
}
</style>