<template>
  <div class="flex flex-col w-full justify-center gap-16 py-48">
    <div class="flex-1 flex flex-col mx-auto text-center max-w-[800px]">
      <h1 class="special-gothic text-6xl uppercase text-white mb-6">
        Fique por dentro do nosso roadmap
      </h1>
    </div>
    <ul class="timeline timeline-vertical">
      <!-- Closed Beta -->
      <li>
        <div class="timeline-start timeline-box max-w-96 my-4 p-8 text-white">
          <h3 class="text-xl special-gothic uppercase">🧪 Closed Beta</h3>
          <p>01/09/2024 ~ 20/09/2024</p>
          <p>Teste fechado para convidados, ajustes finais e balanceamento.</p>
        </div>
        <div class="timeline-middle">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            class="text-[#e69e07] h-5 w-5">
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
              clip-rule="evenodd" />
          </svg>
        </div>
        <hr class="bg-[#e69e07]" />
      </li>
      
      <!-- Open Beta -->
      <li>
        <hr class="bg-[#e69e07]" />
        <div class="timeline-middle">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            class="text-[#e69e07] h-5 w-5">
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
              clip-rule="evenodd" />
          </svg>
        </div>
        <div class="timeline-end timeline-box max-w-96 my-4 p-8 text-white">
          <h3 class="text-xl special-gothic uppercase">🎯 Open Beta</h3>
          <p>27/09/2024 ~ 11/10/2024</p>
          <p>Beta aberto para todos, ajustes finais baseados no feedback da comunidade.</p>
        </div>
        <hr class="bg-[#e69e07]" />
      </li>
      
      <!-- Primeira Temporada -->
      <li>
        <hr :class="isSeasonActive ? 'bg-[#e69e07]' : ''" />
        <div class="timeline-start timeline-box max-w-96 my-4 p-8 text-white">
          <h3 class="text-xl special-gothic uppercase">🏆 Primeira Temporada</h3>
          <p>18/10/2024</p>
          <p>Lançamento oficial da primeira temporada. Itens Grade S padrão do Interlude + Classic Customs.</p>
        </div>
        <div class="timeline-middle">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            :class="isSeasonActive ? 'text-[#e69e07]' : ''"
            class="h-5 w-5">
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
              clip-rule="evenodd" />
          </svg>
        </div>
        <hr />
      </li>
      
      <!-- Primeiro Campeonato PVP -->
      <li>
        <hr />
        <div class="timeline-middle">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            class="h-5 w-5">
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
              clip-rule="evenodd" />
          </svg>
        </div>
        <div class="timeline-end timeline-box max-w-96 my-4 p-8 text-white">
          <h3 class="text-xl special-gothic uppercase">⚔️ Primeiro Campeonato PVP</h3>
          <p>Final de Novembro 2024</p>
          <p>O primeiro mega evento PVP solo competitivo, com transmissão no YouTube e conteúdos inéditos.</p>
        </div>
        <hr />
      </li>
      
      <!-- Primeira Siege -->
      <li>
        <hr />
        <div class="timeline-start timeline-box max-w-96 my-4 p-8 text-white">
          <h3 class="text-xl special-gothic uppercase">🛡️ Primeira Siege</h3>
          <p>Janeiro 2025</p>
          <p>Primeira Siege oficial do servidor. Clãs vencedores receberão % dos lucros de todas as moedas na região conquistada.</p>
        </div>
        <div class="timeline-middle">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            class="h-5 w-5">
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
              clip-rule="evenodd" />
          </svg>
        </div>
        <hr />
      </li>
      
      <!-- Segunda temporada -->
      <li class="opacity-50">
        <hr />
        <div class="timeline-middle">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 20 20"
            fill="currentColor"
            class="h-5 w-5">
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
              clip-rule="evenodd" />
          </svg>
        </div>
        <div class="timeline-end timeline-box max-w-96 my-4 p-8 text-white">
          <h3 class="text-xl special-gothic uppercase">🚀 Segunda Temporada</h3>
          <p>Fevereiro/Março de 2025</p>
          <p>Prepare-se para uma temporada ainda mais intensa e competitiva, com novos itens, desafios inéditos e recompensas exclusivas!</p>
        </div>
        <hr />
      </li>
    </ul>
  </div>
</template>


<script lang="ts" setup>
// Pegar a data alvo do runtimeConfig
const runtimeConfig = useRuntimeConfig();
const targetDate = new Date(runtimeConfig.public.targetDate);

// Data atual
const currentDate = ref(new Date());

// Computed para verificar se a "Primeira Temporada" está ativa
const isSeasonActive = computed(() => currentDate.value >= targetDate);
</script>

<style>

</style>