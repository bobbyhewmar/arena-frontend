<template>
  <div class="!bg-[#311237] bg-contain bg-no-repeat bg-top min-h-svh">
    <div class="!bg-[url(/assets/background-arena.png)] bg-no-repeat bg-top pt-16">
      <div class="flex flex-col w-full max-w-[628px] self-center justify-start items-center mx-auto gap-24 py-24">
        <!-- <CountDown id="basic-informations" :time="time" mode="dark" class="mb-8" /> -->
        <RegisterFormUltra />
        <PageFooterUltra />
        <Rules />
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
const runtimeConfig = useRuntimeConfig();
const time = ref(runtimeConfig.public.targetDateUltra);

definePageMeta({
  layout: 'ultra'
})

defineOgImageComponent('Nuxt', {
  headline: 'INTERLUDE 100X PVP COMPETITIVO',
  title: 'L2 Arena',
  description: 'Nem todo server pvp tem asa.',
})

defineOgImage({ url: '/OG_IMAGE.png', width: 1200, height: 600, alt: 'L2 Arena - Custom PvP' })

// const runtimeConfig = useRuntimeConfig()
// const time = ref(runtimeConfig.public.targetDate)
</script>

<style></style>