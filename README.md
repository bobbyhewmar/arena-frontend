# 🚀 L2 Arena Frontend – Nuxt 3

Este projeto é o frontend oficial do **L2 Arena**, desenvolvido em **Nuxt 3**, utilizando TailwindCSS, Strapi, Pinia, Turnstile, Meta Pixel e diversas integrações essenciais para alto desempenho e SEO.

---

## 📦 Tecnologias Principais

- **NodeJS 22+**
- **Nuxt 3**
- **TailwindCSS + DaisyUI**
- **Pinia + Persisted State**
- **Strapi Integration**
- **Cloudflare Turnstile**
- **Nuxt OG Image**
- **Meta Pixel**
- **Swiper.js**
- **Resend Email API**

---

# 🔧 Instalação

Clone o repositório e instale as dependências:

```bash
git clone <repo-url>
cd frontend/
npm install
```

---

## ⚙️ Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto:

```
# Turnstile
NUXT_TURNSTILE_SECRET_KEY=
NUXT_TURNSTILE_SITE_KEY=

# Resend
NUXT_RESEND_API_KEY=

# Datas públicas
NUXT_PUBLIC_TARGET_DATE=
NUXT_PUBLIC_TARGET_DATE_ULTRA=

# APIs públicas
NUXT_PUBLIC_API_CLASSIC_URL=
NUXT_PUBLIC_API_ULTRA_URL=

# Scripts
NUXT_PUBLIC_META_PIXEL_ID=
```

---

# 🧪 Ambiente de Desenvolvimento

Inicie o servidor local:

```bash
npm run dev
```

A aplicação estará disponível em:

```
http://localhost:3000
```

---

# 🏭 Build de Produção

Gerar build otimizado:

```bash
npm run build
```

Iniciar servidor de produção:

```bash
npm run preview
```

Ou iniciar manualmente:

```bash
node .output/server/index.mjs
```

---

# 🔥 Deploy com PM2 (Produção)

Instalar o PM2:

```bash
npm install -g pm2
```

Iniciar o projeto:

```bash
pm2 start .output/server/index.mjs --name frontend
```

Salvar estado e configurar startup automático:

```bash
pm2 save
pm2 startup
```

---

# 🌐 Configuração NGINX (Reverse Proxy)

Crie o arquivo:

```
/etc/nginx/sites-available/seudominio.com
```

Conteúdo:

```
server {
    listen 80;
    server_name sua-url.com www.sua-url.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Ativar o site:

```bash
sudo ln -s /etc/nginx/sites-available/seudominio.com /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

# 🔒 Certificado SSL (HTTPS) com Certbot

Instalar Certbot:

```bash
sudo apt install certbot python3-certbot-nginx
```

Gerar certificado SSL:

```bash
sudo certbot --nginx -d seudominio.com -d www.seudominio.com
```

Checar renovação automática:

```bash
systemctl status certbot.timer
```

---

# 📁 Estrutura do Projeto

```
.
├── public/
├── components/
├── composables/
├── layouts/
├── pages/
├── server/
├── stores/
├── types/
├── utils/
├── nuxt.config.ts
├── package.json
├── app.vue
├── tailwind.config.js
├── tsconfig.json
├── .gitignore
└── .env-example
```

---

# 🛠 Comandos Úteis

| Comando | Descrição |
|--------|-----------|
| npm run dev | Ambiente de desenvolvimento |
| npm run build | Build de produção |
| npm run preview | Testar build local |
| pm2 restart frontend | Reiniciar app |
| pm2 logs frontend | Ver logs |
| pm2 stop frontend | Parar app |

---

# 🤝 Contribuição

Pull requests são bem-vindos.  
Para grandes mudanças, abra uma issue antes para discutirmos.

---

# 📄 Licença

Projeto privado. Todos os direitos reservados.


## ENG

# 🚀 L2 Arena Frontend – Nuxt 3

This project is the official frontend for **L2 Arena**, developed in **Nuxt 3**, using TailwindCSS, Strapi, Pinia, Turnstile, Meta Pixel, and several essential integrations for high performance and SEO.

---

## 📦 Main Technologies

- **Nuxt 3**
- **TailwindCSS + DaisyUI**
- **Pinia + Persisted State**
- **Strapi Integration**
- **Cloudflare Turnstile**
- **Nuxt OG Image**
- **Meta Pixel**
- **Swiper.js**
- **Resend Email API**

---

# 🔧 Installation

Clone the repository and install the dependencies:

```bash
git clone <repo-url>
cd frontend
npm install

```

---

## ⚙️ Environment Variables

Create a `.env` file in the project root:

```
# Turnstile NUXT_TURNSTILE_SECRET_KEY=
NUXT_TURNSTILE_SITE_KEY=

# Resend
NUXT_RESEND_API_KEY=

# Public Dates
NUXT_PUBLIC_TARGET_DATE=
NUXT_PUBLIC_TARGET_DATE_ULTRA=

# Public APIs
NUXT_PUBLIC_API_CLASSIC_URL=
NUXT_PUBLIC_API_ULTRA_URL=

# Scripts
NUXT_PUBLIC_META_PIXEL_ID=


---

# 🧪 Development Environment

Start the local server:

```bash.npm run dev
```

The application will be available at:

```
http://localhost:3000
```

---

# 🏭 Production Build

Generate optimized build:

```bash.npm run build
```

Start production server:

```bash.npm run preview

Or start manually:

```bash
node .output/server/index.mjs

```

---

# 🔥 Deploy with PM2 (Production)

Install PM2:

```bash
npm install -g pm2

```

Start the project:

```bash
pm2 start .output/server/index.mjs --name frontend

```

Save state and configure automatic startup:

```bash
pm2 save
pm2 startup

```

---

# 🌐 NGINX Configuration (Reverse Proxy)

Create the file:

```
/etc/nginx/sites-available/yourdomain.com

```

Content:

```
server {
listen 80;
server_name your-url.com www.your-url.com; 

location / { 
proxy_pass http://127.0.0.1:3000; 
proxy_http_version 1.1; 
proxy_set_header Upgrade $http_upgrade; 
proxy_set_header Connection 'upgrade'; 
proxy_set_header Host $host; 
proxy_cache_bypass $http_upgrade; 
}

```

Activate the site:

```bash
sudo ln -s /etc/nginx/sites-available/yourdomain.com /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl reload nginx
```

---

# 🔒 SSL Certificate (HTTPS) with Certbot

Install Certbot:

```bash
sudo apt install certbot python3-certbot-nginx
```

Generate SSL certificate:

```bash
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com
```

Check automatic renewal:

```bash
systemctl status certbot.timer
```

---

# 📁 Structure of Project

```
.

├── public/
├── components/
├── composables/
├── layouts/
├── pages/
├── server/
├── stores/
├── types/
├── utils/
├── nuxt.config.ts
├── package.json
├── app.vue
├── tailwind.config.js
├── tsconfig.json
├── .gitignore
└── .env-example
```

---

# 🛠 Commands Useful

| Command | Description |
|--------|-----------|
| npm run dev | Development environment |
| npm run build | Production build |
| npm run preview | Test local build |
| pm2 restart frontend | Restart app |
| pm2 logs frontend | View logs |
| pm2 stop frontend | Stop app |

---

# 🤝 Contribution

Pull requests are welcome. For major changes, please open an issue first so we can discuss them.

---

# 📄 License

Private project. All rights reserved.