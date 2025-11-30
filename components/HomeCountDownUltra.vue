<template>
    <div class="mx-auto w-full max-w-7xl bg-[url(/box-background.png)] bg-center bg-no-repeat p-8 rounded-2xl flex flex-col gap-10 items-center text-[#01131F] px-16 py-32">
      <div class="flex flex-col gap-4 itens-center justify-center text-center">
        <span class="uppercase">Data de lançamento <b class="text-[#e42d3b]">{{ localeTime(time) }} GMT -3</b></span>
        <h1 class="special-gothic text-6xl text-[#250c2a]">
          Jogue grátis agora
        </h1>
      </div>
      <h1 class="special-gothic text-7xl text-[#250c2a] mb-8">
          ONLINE
      </h1>
      <NuxtLink to="/register">
        <button class="btn bg-[#e69e07] hover:bg-[#e69e07]/75 h-16 border-none text-black text-xl special-gothic uppercase px-8" >
          Jogue grátis
        </button>
      </NuxtLink>
    </div>
</template>

<script lang="ts" setup>
const runtimeConfig = useRuntimeConfig()
const time = ref(runtimeConfig.public.targetDateUltra)

const localeTime = (value: string) => {
  return new Date(value).toLocaleString('pt-BR');
}
</script>

<style>

</style>