<template>
    <div class="mx-auto w-full max-w-7xl bg-[url(/box-background.png)] bg-center bg-no-repeat p-8 rounded-2xl flex flex-col gap-10 items-center text-[#01131F] px-16 py-32">
      <div class="flex flex-col gap-4 itens-center justify-center text-center">
        <span class="uppercase">l2arena inaugurou dia <span class="text-[#e69e07]">18/10/2024</span> às 20h GMT-3</span>
        <h1 class="special-gothic text-6xl uppercase">
          ESTAMOS <span class="text-green-500">ONLINE</span> À
        </h1>
      </div>
      <CountDown :time="time" mode="light" class="mb-8" />
      <NuxtLink to="/classic/register">
        <button class="btn bg-[#e69e07] hover:bg-[#e69e07]/75 h-16 border-none text-black text-xl special-gothic uppercase px-8" >
          Cadastrar conta
        </button>
      </NuxtLink>
    </div>
</template>

<script lang="ts" setup>
const runtimeConfig = useRuntimeConfig()
const time = ref(runtimeConfig.public.targetDate)

</script>

<style>

</style>