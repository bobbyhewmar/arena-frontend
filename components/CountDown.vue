<template>
  <div class="grid auto-cols-max grid-flow-col gap-8 text-center h-[130px] ">
    <div class="rounded-box special-gothic flex flex-col p-4 px-6">
      <span class="text-8xl" :class="props.mode === 'light' ? 'text-[#48164e]' : 'text-[#FFFEED]'">
        {{ days }}
      </span>
      dias 
    </div>
    <div class="rounded-box special-gothic flex flex-col p-4 px-6">
      <span class="text-8xl" :class="props.mode === 'light' ? 'text-[#48164e]' : 'text-[#FFFEED]'">
        {{ hours }}
      </span>
      horas 
    </div>
    <span class="text-7xl text-neutral">:</span>
    <div class="rounded-box special-gothic flex flex-col p-4 px-6">
      <span class="text-8xl" :class="props.mode === 'light' ? 'text-[#48164e]' : 'text-[#FFFEED]'">
        {{ minutes }}
      </span>
      minutos
    </div>
    <div class="rounded-box special-gothic flex flex-col p-4 px-6">
      <span class="text-8xl" :class="props.mode === 'light' ? 'text-[#48164e]' : 'text-[#FFFEED]'">
        {{ seconds }}
      </span>
      segundos
    </div>
  </div>
</template>

<script lang="ts" setup>
import { ref, onMounted, onUnmounted } from 'vue';

const props = defineProps({
  time: String,
  mode: String
});

const targetDate = new Date(props.time!).getTime();

const days = ref(0);
const hours = ref(0);
const minutes = ref(0);
const seconds = ref(0);

const updateCountdown = () => {
  const now = new Date().getTime();
  let distance = targetDate - now;

  // Verifica se a data de inauguração já passou
  if (distance < 0) {
    // Calcula o tempo que passou desde a inauguração
    distance = Math.abs(distance);

    days.value = Math.floor(distance / (1000 * 60 * 60 * 24));
    hours.value = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    minutes.value = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    seconds.value = Math.floor((distance % (1000 * 60)) / 1000);
  } else {
    // Exibe o tempo restante para a inauguração, caso ela ainda não tenha ocorrido
    days.value = Math.floor(distance / (1000 * 60 * 60 * 24));
    hours.value = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    minutes.value = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    seconds.value = Math.floor((distance % (1000 * 60)) / 1000);
  }
};

let interval: ReturnType<typeof setInterval>;

onMounted(() => {
  updateCountdown();
  interval = setInterval(updateCountdown, 1000);
});

onUnmounted(() => {
  clearInterval(interval);
});
</script>

<style scoped>
.countdown {
  display: flex;
  justify-content: center;
  align-items: center;
}
</style>
