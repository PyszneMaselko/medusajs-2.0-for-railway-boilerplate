# Używamy Node.js + Debian (łatwy dostęp do apt)
FROM node:18-bullseye

# Instalujemy LibreOffice i zależności systemowe
RUN apt-get update && \
    apt-get install -y libreoffice && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*

# Katalog roboczy
WORKDIR /app

# Kopiujemy pliki package.json
COPY package*.json ./

# Instalujemy wszystkie paczki z notatek
RUN npm install openai \
    docx \
    libreoffice-convert \
    @rsc-labs/medusa-documents-v2@0.2.11 --legacy-peer-deps

# Instalacja pozostałych zależności projektu
RUN npm install

# Kopiujemy resztę kodu
COPY . .

# Otwieramy port dla Medusy
EXPOSE 9000

# Komenda startowa
CMD ["npx", "medusa", "start"]