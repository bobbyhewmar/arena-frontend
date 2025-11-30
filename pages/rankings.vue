<template>
  <div class="!bg-[url(/background-btc.png)] bg-no-repeat bg-top min-h-svh">
    <div class="flex flex-col w-full max-w-[1100px] self-center justify-start items-center mx-auto gap-24 py-24 pt-32">
      <RankingListUltra />
      <PageFooterUltra />
      <Rules />
    </div>
  </div>
</template>

<script lang="ts" setup>

definePageMeta({
  layout: 'ultra'
})

defineOgImageComponent('Nuxt', {
  headline: 'INTERLUDE 100X PVP COMPETITIVO',
  title: 'L2 Arena',
  description: 'Nem todo server pvp tem asa.',
})

defineOgImage({ url: '/OG_IMAGE.png', width: 1200, height: 600, alt: 'L2 Arena - Custom PvP' })

</script>

<style></style>