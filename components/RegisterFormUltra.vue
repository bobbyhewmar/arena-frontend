<template>
  <div class="flex flex-col justify-start items-center w-full">
    <!-- <img class="relative w-[210px] h-[155px] z-20 mb-16" width="210" height="155"
      src="/assets/logo_arena_pvp.png" alt="Logo - L2 Arena"> -->
    <div v-if="!success" class="flex flex-col w-full bg-[#FFFEED] p-16 rounded-2xl">
      <h1 class="text-center special-gothic text-4xl uppercase text-[#250c2a] font-bold mb-12">
        Register new account
      </h1>
      <div class="flex flex-col gap-6">
        <label class="input input-bordered flex items-center gap-2 p-8 bg-[#250c2a] text-white">
          <input type="text" v-model="username" class="grow" placeholder="Username" />
        </label>
        <label class="input input-bordered flex items-center gap-2 p-8 bg-[#250c2a] text-white">
          <input type="text" v-model="email" class="grow" placeholder="Email" />
        </label>
        <label class="input input-bordered flex items-center gap-2 p-8 bg-[#250c2a] text-white" :class="passwordStrengthColor">
          <input type="password" v-model="password" class="grow" placeholder="Password"
            @input="checkPasswordStrength" />
        </label>

        <label class="input input-bordered flex items-center gap-2 p-8 bg-[#250c2a] text-white" :class="passwordMatchColor">
          <input type="password" v-model="confirmPassword" class="grow" placeholder="Confirm Password"
            @input="checkPasswordsMatch" />
        </label>
        <div class="flex flex-col">
          <!-- Indicador de força da senha -->
          <div class="text-sm" :class="passwordStrengthColor">{{ passwordStrengthText }}</div>
          <!-- Indicador se as senhas são iguais -->
          <div v-if="password && confirmPassword" class="text-sm" :class="passwordMatchColor">{{ passwordMatchMessage }}
          </div>
        </div>

        <NuxtTurnstile :ref="turnstile" v-model="token" />
        <div class="flex flex-col gap-2">
          <span class="inline-flex gap-2 items-center text-neutral">
            <input type="checkbox" v-model="agreeToTerms"
              class="checkbox border-[#0072BE] [--chkbg:#0072BE] [--chkfg:white] checked:border-blue-800 checkbox-sm" />
            Eu confirmo que li e concordo com as <label for="server_rules_modal" class="link link-primary">regras da comunidade</label>
          </span>
          <span class="inline-flex gap-2 items-center text-neutral">
            <input type="checkbox" v-model="subscribeToUpdates"
              class="checkbox border-[#0072BE] [--chkbg:#0072BE] [--chkfg:white] checked:border-blue-800 checkbox-sm" />
              Eu concordo em receber conteúdos exclusivos e atualizações via email
          </span>
        </div>
        <button @click="register"
          class="btn bg-[#e69e07] hover:bg-[#e69e07]/75 h-16 border-none text-[#250c2a] text-xl special-gothic uppercase">
          <span v-if="!loading">Create account</span>
          <span v-else class="loading loading-spinner"></span>
        </button>
      </div>
    </div>
    <div v-else class="flex flex-col w-full bg-[#FFFEED] p-16 pt-32 rounded-2xl">
      <h1 class="text-center special-gothic text-4xl uppercase text-neutral font-bold mb-2">
        Thank you for registering!
      </h1>
      <div class="flex flex-col gap-6 items-center">
        <small class="text-sm text-center max-w-96 mb-4 text-neutral">Join our community, and let's create together
          the largest PVP community in the Americas!</small>
        <NuxtLink to="https://chat.whatsapp.com/JpXuzWnU5fuIxxIa0gZ50J" target="_blank" :external="true"
          class="btn btn-neutral w-4/6 text-white">
          <SvgDiscorIcon class="h-6 w-6" /> Join the community
        </NuxtLink>
        
        <NuxtLink to="/downloads"
          class="btn btn-neutral w-4/6 text-white">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M17.625 7.5H12.75V14.6892L15.2198 12.2198C15.3616 12.0851 15.5505 12.0111 15.746 12.0136C15.9416 12.0161 16.1285 12.0949 16.2668 12.2332C16.4051 12.3715 16.4839 12.5584 16.4864 12.754C16.4889 12.9495 16.4149 13.1384 16.2802 13.2802L12.5302 17.0302C12.3895 17.1707 12.1988 17.2497 12 17.2497C11.8012 17.2497 11.6105 17.1707 11.4698 17.0302L7.71984 13.2802C7.58513 13.1384 7.51114 12.9495 7.51364 12.754C7.51614 12.5584 7.59495 12.3715 7.73325 12.2332C7.87155 12.0949 8.0584 12.0161 8.25398 12.0136C8.44955 12.0111 8.63836 12.0851 8.78016 12.2198L11.25 14.6892V7.5H6.375C5.67904 7.50074 5.01179 7.77754 4.51967 8.26967C4.02755 8.76179 3.75074 9.42904 3.75 10.125V19.875C3.75074 20.571 4.02755 21.2382 4.51967 21.7303C5.01179 22.2225 5.67904 22.4993 6.375 22.5H17.625C18.321 22.4993 18.9882 22.2225 19.4803 21.7303C19.9725 21.2382 20.2493 20.571 20.25 19.875V10.125C20.2493 9.42904 19.9725 8.76179 19.4803 8.26967C18.9882 7.77754 18.321 7.50074 17.625 7.5ZM12.75 2.25C12.75 2.05109 12.671 1.86032 12.5303 1.71967C12.3897 1.57902 12.1989 1.5 12 1.5C11.8011 1.5 11.6103 1.57902 11.4697 1.71967C11.329 1.86032 11.25 2.05109 11.25 2.25V7.5H12.75V2.25Z"
              fill="#e69e07" />
          </svg>
          Download
        </NuxtLink>
      </div>
    </div>
    <NuxtLink to="/" class="link text-white mt-4">
      < Home page</NuxtLink>
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
import { triggerConfetti } from '~/utils/confetti'


const token = ref()
const turnstile = ref()
const username = ref<string>('');
const email = ref<string>('');
const password = ref<string>('');
const confirmPassword = ref<string>('');
const agreeToTerms = ref<boolean>(true);
const subscribeToUpdates = ref<boolean>(true);
const loading = ref<boolean>(false);
const success = ref<boolean>(false);

// Controle de força da senha
const passwordStrengthText = ref<string>('');
const passwordStrengthColor = ref<string>('');

// Mensagem visual quando as senhas não coincidem
const passwordMatchMessage = ref<string>('');
const passwordMatchColor = ref<string>('');

// Expressão regular para senha forte
const passwordRegex = /^[A-Za-z0-9]{4,16}$/;

// Função para verificar a força da senha
const checkPasswordStrength = () => {
  if (!passwordRegex.test(password.value)) {
    passwordStrengthText.value = 'Senha não deve conter caracteres especiais e deve ter entre 4 e 16 caracteres alfanuméricos.';
    passwordStrengthColor.value = 'text-red-500';
  } else {
    passwordStrengthText.value = 'Senha válida.';
    passwordStrengthColor.value = 'text-green-500';
  }
};

// Função para verificar se as senhas são iguais
const checkPasswordsMatch = () => {
  if (password.value !== confirmPassword.value) {
    passwordMatchMessage.value = 'As senhas não coincidem.';
    passwordMatchColor.value = 'text-red-500';
  } else {
    passwordMatchMessage.value = 'As senhas coincidem.';
    passwordMatchColor.value = 'text-green-500';
  }
};

const accountRegex = /^[A-Za-z0-9]{4,14}$/;

const { proxy } = useScriptMetaPixel();
const cookieStore = useCookieStore();

const register = async () => {
  if (loading.value) return;
  loading.value = true;

  if (!username.value || !email.value || !password.value || !confirmPassword.value) {
    alert('Please fill out all fields.');
    loading.value = false;
    return;
  }

  if (!agreeToTerms.value) {
    alert('You must agree to the community rules.');
    loading.value = false;
    return;
  }

  if (!accountRegex.test(username.value)) {
    alert('Username must be between 4 and 14 characters long.');
    loading.value = false;
    return;
  }

  if (!passwordRegex.test(password.value)) {
    alert('Password must be between 4 and 16 characters long.');
    loading.value = false;
    return;
  }

  if (password.value !== confirmPassword.value) {
    alert('Passwords do not match. Please check again.');
    loading.value = false;
    return;
  }

  try {
    const { data, error } = await useFetch('/api/register-ultra', {
      method: 'POST',
      body: {
        username: username.value,
        email: email.value,
        password: password.value,
        token: token.value,
      },
    });

    if (error.value) {
      const errorData = await error.value.data;
      alert(errorData.statusMessage || 'An error occurred. Please try again.');
    } else {
      username.value = '';
      email.value = '';
      password.value = '';
      confirmPassword.value = '';
      success.value = true;
      triggerConfetti();
      if (cookieStore.consentGiven) {
        proxy.fbq('track', 'CompleteRegistration');
      }
    }
  } catch (err) {
    alert('An unexpected error occurred. Please try again.');
    console.error(err);
  } finally {
    loading.value = false;
  }
};
</script>

<style></style>
