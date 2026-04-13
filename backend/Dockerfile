FROM node:20-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy all other backend files
COPY . .

# Generate Prisma Client
RUN npx prisma generate

# Expose API port
EXPOSE 3000

# Start server
CMD ["node", "server.js"]
