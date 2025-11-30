<template>
  <div class="!bg-[#311237] bg-contain bg-no-repeat bg-top min-h-svh">
    <div
      class="!bg-[url(/assets/background-arena.png)]  bg-no-repeat bg-top flex flex-col w-full self-center justify-start items-center mx-auto gap-24 py-24 pt-32 px-8 md:px-0">
      <img src="/assets/arena-pvp.png" class="w-5/6 md:w-auto md:h-[500px]"
        alt="L2 Arena Status - Inauguração 07/02/2025" />
      <HomeCountDownUltra />
      <div class="w-full">
        <HomeStepsUltra />
      </div>
      <HomeCTAultra />
      <RoadMapUltra id="roadmap" />
      <PageFooterUltra />
    </div>
  </div>
</template>

<script lang="ts" setup>
import { triggerConfetti } from '~/utils/confetti'

useHead({
  title: 'L2 Arena - Lineage 2'
})

onMounted(() => {
  triggerConfetti();
})

definePageMeta({
  layout: 'ultra'
})

defineOgImageComponent('Nuxt', {
  headline: 'INTERLUDE 100X PVP COMPETITIVO',
  title: 'L2 Arena - Lineage 2',
  description: 'Nem todo server pvp tem asa.',
})
defineOgImage({ url: '/OG_IMAGE.png', width: 1200, height: 600, alt: 'L2 Arena - Lineage 2' })
</script>

<style></style>