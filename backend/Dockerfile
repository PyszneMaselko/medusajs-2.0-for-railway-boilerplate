# Node.js 22 + Debian Bullseye
FROM node:22-bullseye

# Instalacja LibreOffice
RUN apt-get update && \
    apt-get install -y libreoffice && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*