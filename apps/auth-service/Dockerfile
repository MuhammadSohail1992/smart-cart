# Use a lightweight Node image
FROM node:22-alpine

# Set working directory to repo root
WORKDIR /usr/src/app

# Copy monorepo package files first
COPY package*.json ./
COPY nx.json ./
COPY tsconfig.base.json ./

# Install dependencies
RUN npm install

# Copy the entire repository
COPY . .

# Build only the auth-service
RUN npx nx build auth-service

# Expose your app port
EXPOSE 3001

# Start the built app from the correct dist folder
# CMD ["node", "dist/apps/auth-service/main.js"]
CMD ["node", "dist/apps/auth-service/src/main.js"]
