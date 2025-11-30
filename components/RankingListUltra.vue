<template>
  <div class="flex flex-col justify-start items-center w-full">
    <img class="relative h-[355px] z-20 mb-20" src="/banner-ultra.webp" alt="Logo - L2 Arena" />

    <!-- Barra de pesquisa -->
    <div class="flex w-full mb-8 items-center">
      <label class="input input-bordered flex items-center gap-2 self-start">
        <input 
          type="text" 
          class="grow" 
          placeholder="Search" 
          v-model="searchQuery" 
        />
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="currentColor" class="h-4 w-4 opacity-70">
          <path fill-rule="evenodd"
            d="M9.965 11.026a5 5 0 1 1 1.06-1.06l2.755 2.754a.75.75 0 1 1-1.06 1.06l-2.755-2.754ZM10.5 7a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z"
            clip-rule="evenodd" />
        </svg>
      </label>
      <div class="flex items-center gap-3 ml-auto">
        <button 
          v-for="filter in allowedFilters" 
          :key="filter" 
          class="btn bg-[#e69e07] hover:bg-[#e69e07]/75 text-black rounded-full"
          :class="{ 'bg-white': selectedFilter === filter }"
          @click="changeFilter(filter)"
        >
          {{ getRankingLabel(filter) }}
        </button>
      </div>
    </div>

    <!-- Tabela de ranking -->
    <div class="flex flex-col w-full bg-[#FFFEED] p-16 rounded-2xl">
      <div class="overflow-x-auto rounded-md">
        <table class="table table-lg text-black">
          <thead class="bg-black/5">
            <tr>
              <th width="5%">#</th>
              <th width="45%">Player</th>
              <th width="25%">Clã</th>
              <th width="25%">Conexão</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(player, index) in rankings" :key="player.obj_Id">
              <td>{{ (currentPage - 1) * pageSize + index + 1 }}</td>
              <td>
                <div class="flex items-center gap-3">
                  <div class="avatar">
                    <div class="mask mask-squircle h-12 w-12">
                      <img src="https://img.daisyui.com/images/profile/demo/2@94.webp" alt="Avatar" />
                    </div>
                  </div>
                  <div>
                    <div class="font-bold">{{ player.char_name }}</div>
                    <div class="text-sm opacity-50">{{ player[selectedFilter] }} {{ getRankingLabel(selectedFilter) }}</div>
                  </div>
                </div>
              </td>
              <td>{{ player.clan_name || 'Sem Clã' }}</td>
              <td>
                <span class="badge" :class="player.online ? 'badge-success' : 'badge-danger'">
                  {{ player.online ? 'Online' : 'Offline' }}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Paginação -->
    <div class="flex gap-2 mt-4 text-white">
      <button class="btn" @click="changePage(currentPage - 1)" :disabled="currentPage === 1">&laquo;</button>
      <button 
        v-for="page in visiblePages" 
        :key="page" 
        class="btn" 
        :class="{ 'bg-[#e69e07] text-black': page === currentPage }" 
        @click="changePage(page)"
      >
        {{ page }}
      </button>
      <button class="btn" @click="changePage(currentPage + 1)" :disabled="currentPage === totalPages">&raquo;</button>
    </div>
  </div>
</template>

<script setup>

const route = useRoute();
const router = useRouter();

const searchQuery = ref(route.query.search || '');
const selectedFilter = ref(route.query.filter || 'pvpkills');
const currentPage = ref(Number(route.query.page) || 1);
const pageSize = ref(20);

const { data } = useFetch('/api/ranking', {
  params: computed(() => ({
    filter: selectedFilter.value,
    page: searchQuery.value ? 1 : currentPage.value,
    limit: pageSize.value,
    search: searchQuery.value
  })),
  watch: [selectedFilter, currentPage, searchQuery], 
  lazy: false 
});

const rankings = computed(() => data.value?.data || []);
const totalPages = computed(() => data.value?.totalPages || 1);
const allowedFilters = computed(() => data.value?.allowedFilters || []);

const updateQueryParams = (params) => {
  router.replace({ query: { ...route.query, ...params } });
};

const changeFilter = (filter) => {
  selectedFilter.value = filter;
  currentPage.value = 1;
  updateQueryParams({ filter, page: 1 });
};

const changePage = (page) => {
  if (page < 1 || page > totalPages.value) return;
  currentPage.value = page;
  updateQueryParams({ page });
};

const visiblePages = computed(() => {
  let start = Math.max(1, currentPage.value - 2);
  let end = Math.min(totalPages.value, start + 4);
  return Array.from({ length: end - start + 1 }, (_, i) => start + i);
});

const getRankingLabel = (value) => ({
  pvpkills: 'PvP Kills',
  pkkills: 'PK Kills',
  raidkills: 'Raid Kills',
  oly_wins: 'Olympiads',
  arena_wins: 'Arena Wins'
}[value] || value);

let searchTimeout = null;

watch(searchQuery, () => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    updateQueryParams({ search: searchQuery.value || undefined, page: 1 });
  }, 500);
});

</script>
