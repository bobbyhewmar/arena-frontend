<template>
<!-- Put this part before </body> tag -->
<input type="checkbox" id="server_rules_modal" class="modal-toggle" />
<div class="modal" role="dialog">
  <div class="modal-box">
    <h3 class="text-3xl mb-6 special-gothic">Regras do Servidor</h3>
    <div v-for="section in rules" :key="section.title" class="rule-section mb-6">
      <h2 class="text-xl special-gothic mb-4">{{ section.title }}</h2>
      <ul class="list-disc list-inside space-y-2">
        <li v-for="rule in section.rules" :key="rule.title" class="text-lg">
          <span class="font-bold">{{ rule.title }}</span>: {{ rule.description }}
        </li>
      </ul>
    </div>
  </div>
  <label class="modal-backdrop" for="server_rules_modal">Close</label>
</div>
</template>

<script setup>
import { ref } from 'vue'

// Regras do Servidor
const rules = ref([
  {
    title: 'Comportamento Geral',
    rules: [
      {
        title: 'Respeito Mútuo',
        description: 'Todos os jogadores devem tratar uns aos outros com respeito e cortesia, independentemente de diferenças de opinião, habilidade ou experiência de jogo. É estritamente proibido qualquer tipo de assédio, bullying, discriminação ou discurso de ódio.',
      },
      {
        title: 'Linguagem Apropriada',
        description: 'O uso de linguagem ofensiva, vulgar ou inadequada nos canais de comunicação do jogo (chat geral, privado, clã, etc.) não será tolerado.',
      },
      {
        title: 'Conduta Esportiva',
        description: 'Os jogadores devem manter uma conduta esportiva, evitando provocações excessivas ou comportamento tóxico durante o jogo.',
      },
    ],
  },
  {
    title: 'Uso de Software e Exploits',
    rules: [
      {
        title: 'Proibição de Hacks e Cheats',
        description: 'É estritamente proibido o uso de qualquer tipo de software de terceiros que ofereça vantagem injusta, incluindo bots, macros não autorizadas, hacks ou qualquer forma de cheat.',
      },
      {
        title: 'Exploração de Bugs',
        description: 'Jogadores não devem explorar bugs ou falhas no jogo para obter vantagens injustas. Qualquer bug encontrado deve ser reportado imediatamente à equipe de suporte do servidor.',
      },
      {
        title: 'Ferramentas e Modificações Permitidas',
        description: 'Apenas modificações aprovadas oficialmente pelo servidor são permitidas. Consulte as diretrizes do servidor ou entre em contato com a equipe de suporte para confirmação.',
      },
    ],
  },
  {
    title: 'Contas e Segurança',
    rules: [
      {
        title: 'Propriedade da Conta',
        description: 'Cada jogador é responsável pela segurança de sua própria conta. Compartilhar contas com outros jogadores é desencorajado e, se resultar em problemas, a equipe do servidor não se responsabilizará pelas consequências.',
      },
      {
        title: 'Proteção de Informações Pessoais',
        description: 'Nunca compartilhe informações pessoais sensíveis ou detalhes da conta com ninguém. A equipe do servidor nunca solicitará sua senha ou informações pessoais. Desconfie de quaisquer solicitações desse tipo.',
      },
      {
        title: 'Recuperação de Conta',
        description: 'Em caso de perda de acesso à conta, siga os procedimentos oficiais de recuperação fornecidos pelo servidor. Forneça todas as informações necessárias de forma precisa para facilitar o processo de recuperação.',
      },
    ],
  },
  {
    title: 'Comércio e Transações',
    rules: [
      {
        title: 'Transações In-Game',
        description: 'O comércio de itens e moedas dentro do jogo deve seguir as mecânicas oficiais do jogo. É proibida a prática de scam (golpes) durante transações; qualquer tentativa de enganar outro jogador será punida severamente.',
      },
      {
        title: 'Transações por Dinheiro Real',
        description: 'É estritamente proibido comprar ou vender contas, itens, moedas ou qualquer serviço relacionado ao jogo por dinheiro real ou outras formas de compensação fora do jogo. Envolvimento em RMT (Real Money Trading) resultará em banimento permanente.',
      },
      {
        title: 'Sistema de Doações',
        description: 'As doações ao servidor são voluntárias e devem ser feitas apenas através dos métodos oficiais fornecidos. Benefícios ou recompensas recebidas por doações não devem ser revendidas ou trocadas por dinheiro real.',
      },
    ],
  },
  {
    title: 'Interação com a Equipe do Servidor',
    rules: [
      {
        title: 'Respeito aos Administradores e Moderadores',
        description: 'Os membros da equipe do servidor devem ser tratados com respeito em todas as interações. Siga as instruções e diretrizes fornecidas pela equipe para garantir uma experiência de jogo harmoniosa.',
      },
      {
        title: 'Reporte de Problemas e Infrações',
        description: 'Use os canais apropriados para reportar bugs, problemas técnicos ou violações das regras por outros jogadores. Forneça informações detalhadas e evidências quando possível para ajudar na investigação.',
      },
      {
        title: 'Abuso de Sistema de Suporte',
        description: 'Não abuse do sistema de suporte com solicitações desnecessárias, spam ou informações falsas. Uso inadequado do suporte pode resultar em restrições temporárias ou permanentes.',
      },
    ],
  },
  {
    title: 'Comunicação e Chat',
    rules: [
      {
        title: 'Spam e Publicidade',
        description: 'É proibido o envio de mensagens repetitivas (spam) nos canais de chat do jogo. Não é permitido fazer publicidade de outros servidores, produtos ou serviços não relacionados sem autorização prévia.',
      },
      {
        title: 'Divulgação de Informações Confidenciais',
        description: 'Não compartilhe informações pessoais de outros jogadores sem consentimento. Evite divulgar informações confidenciais ou privadas que possam comprometer a segurança de alguém.',
      },
      {
        title: 'Conteúdo Inapropriado',
        description: 'O compartilhamento de conteúdo adulto, violento ou ofensivo nos canais de comunicação do jogo é estritamente proibido.',
      },
    ],
  },
  {
    title: 'Nomeação de Personagens e Clãs',
    rules: [
      {
        title: 'Nomes Apropriados',
        description: 'Os nomes de personagens, pets e clãs não devem conter linguagem ofensiva, vulgar ou inapropriada. Nomes que imitem ou se passem por membros da equipe do servidor são proibidos.',
      },
      {
        title: 'Mudança de Nomes',
        description: 'A equipe do servidor reserva-se o direito de solicitar ou forçar a mudança de nomes que violem essas diretrizes. Reincidência em nomes inapropriados pode resultar em penalidades adicionais.',
      },
    ],
  },
  {
    title: 'Eventos e Atividades Especiais',
    rules: [
      {
        title: 'Participação Justa',
        description: 'Durante eventos oficiais do servidor, todos os jogadores devem seguir as regras específicas estabelecidas para cada evento. Qualquer tentativa de manipular ou trapacear em eventos resultará em desqualificação e possíveis penalidades adicionais.',
      },
      {
        title: 'Cooperação',
        description: 'Incentiva-se a cooperação e espírito comunitário durante eventos e atividades especiais para promover uma experiência positiva para todos os participantes.',
      },
    ],
  },
  {
    title: 'Penalidades e Aplicação das Regras',
    rules: [
      {
        title: 'Sistema de Penalidades',
        description: 'As violações das regras serão tratadas caso a caso, com penalidades que variam desde avisos até banimentos temporários ou permanentes, dependendo da gravidade e frequência das infrações. A equipe do servidor tem autoridade final na determinação das penalidades apropriadas para cada situação.',
      },
      {
        title: 'Apelações',
        description: 'Jogadores que acreditam ter sido penalizados injustamente podem entrar em contato com a equipe de suporte para apelar da decisão. As apelações devem ser feitas de forma respeitosa e fornecer argumentos e evidências claros para serem consideradas.',
      },
      {
        title: 'Atualizações das Regras',
        description: 'As regras do servidor podem ser atualizadas periodicamente. É responsabilidade dos jogadores manter-se informados sobre quaisquer mudanças. Avisos sobre atualizações importantes serão fornecidos através dos canais oficiais do servidor.',
      },
    ],
  },
  {
    title: 'Aceitação das Regras',
    rules: [
      {
        title: 'Concordância',
        description: 'Ao criar uma conta e jogar no servidor, o jogador concorda automaticamente com todas as regras aqui estabelecidas. O desconhecimento das regras não será aceito como justificativa para violações.',
      },
      {
        title: 'Feedback e Sugestões',
        description: 'Feedback construtivo e sugestões para melhoria das regras e do servidor são bem-vindos e podem ser enviados através dos canais apropriados. A equipe do servidor considera o feedback da comunidade essencial para o contínuo desenvolvimento e aprimoramento do ambiente de jogo.',
      },
    ],
  },
])

</script>

<style scoped>
.rules-container {
  @apply max-w-4xl mx-auto;
}

.rule-section h2 {
  @apply text-primary;
}

.rule-section ul li {
  @apply text-neutral-content;
}
</style>
