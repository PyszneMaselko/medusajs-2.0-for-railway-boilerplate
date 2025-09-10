# Używamy Node.js 22 jako bazowego obrazu
FROM node:22-slim

# Ustawiamy zmienne środowiskowe
ENV NODE_ENV=production
ENV PNPM_HOME=/root/.local/share/pnpm
ENV PATH=$PNPM_HOME:$PATH

# Instalujemy zależności systemowe + LibreOffice
RUN apt-get update && \
    apt-get install -y --no-install-recommends \
    libreoffice \
    wget \
    gnupg \
    unzip \
    ca-certificates \
    && apt-get clean && \
    rm -rf /var/lib/apt/lists/*

# Instalujemy pnpm globalnie
RUN corepack enable && corepack prepare pnpm@latest --activate

# Ustawiamy katalog roboczy
WORKDIR /app

# Kopiujemy pliki manifestów najpierw (lepsze cache)
COPY package.json pnpm-lock.yaml ./

# Instalujemy WSZYSTKIE zależności, także devDependencies
RUN pnpm install --frozen-lockfile

# Kopiujemy cały kod backendu
COPY . .

# Budujemy projekt Medusa (ważne, żeby mieć TS w środku!)
RUN pnpm run build

# Na tym etapie możesz usunąć devDependencies, żeby obraz był lżejszy
RUN pnpm prune --prod

# Eksponujemy port backendu (domyślnie 9000 w Medusa)
EXPOSE 9000

# Uruchamiamy backend
CMD ["pnpm", "start"]