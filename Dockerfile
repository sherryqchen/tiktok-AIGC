FROM node:18-alpine

WORKDIR /app

# Install dependencies first (layer cache)
COPY package*.json ./
RUN npm install --production

# Copy app files
COPY index.html styles.css app.js server.js ./

EXPOSE 3000

ENV PORT=3000

CMD ["node", "server.js"]
