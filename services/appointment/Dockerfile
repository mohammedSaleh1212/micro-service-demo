FROM node:18-alpine

# Set the working directory inside the container
WORKDIR /app

# Copy package files first (to leverage Docker caching)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Match the port we defined in docker-compose
EXPOSE 3001

# Start the service
CMD ["node", "index.js"]