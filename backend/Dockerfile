# Node.js 22 na Debian Bullseye
FROM node:22-bullseye

# Instalacja LibreOffice
RUN apt-get update && \
    apt-get install -y libreoffice && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*

# Katalog roboczy
WORKDIR /app

# Kopiujemy pliki zależności
COPY package*.json ./

# Instalacja zależności
RUN npm install

# Kopiujemy resztę kodu
COPY . .

# Otwieramy port
EXPOSE 9000

# Uruchamiamy dokładnie to, co w package.json
CMD ["npm", "start"]