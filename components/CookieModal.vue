<template>
  <div v-if="cookieStore.isOpen" class="cookie-modal">
    <div class="modal-content">
      <h2 class="special-gothic text-2xl uppercase text-neutral font-bold mb-4">Política de Cookies</h2>
      <p class="text-neutral">Este site utiliza cookies para melhorar sua experiência. Ao continuar navegando, você concorda com o uso de cookies.</p>
      <div class="modal-actions">
        <button class="btn bg-[#e69e07] hover:bg-[#e69e07]/75 border-none text-neutral" @click="accept">Aceitar</button>
        <button class="btn btn-link" @click="decline">Recusar</button>
        
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">

const cookieStore = useCookieStore();

const accept = () => {
  cookieStore.acceptCookies();
};

const decline = () => {
  cookieStore.declineCookies();
};
</script>

<style scoped>
.cookie-modal {
  position: fixed;
  bottom: 25px;
  right: 25px;
  background: #FFFEED;
  border-radius: 8px;
  padding: 32px;
  text-align: left;
}

.modal-content {
  max-width: 320px;
  margin: 0 auto;
}

.modal-actions {
  margin-top: 20px;
}

</style>
