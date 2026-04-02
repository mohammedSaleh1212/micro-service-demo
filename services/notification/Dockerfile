FROM node:18-alpine

WORKDIR /app

# Only copy what we need for this service
COPY package*.json ./
RUN npm install

COPY . .

# Match the port in docker-compose
EXPOSE 3002

CMD ["node", "index.js"]