# Node.js 20 na Debianie
FROM node:20-bullseye

# Instalacja LibreOffice
RUN apt-get update && \
    apt-get install -y libreoffice && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*

# Katalog roboczy
WORKDIR /app

# Kopiujemy pliki package.json i package-lock.json
COPY package*.json ./

# Instalacja zależności projektu
RUN npm install

# Kopiujemy resztę kodu backendu
COPY . .

# Otwieramy port
EXPOSE 9000

# Uruchamiamy Medusę
CMD ["npx", "medusa", "start"]