# Multi-stage build for server with React frontend
FROM node:25-alpine AS builder
WORKDIR /app

# Copy and build client
COPY client/package*.json ./client/
WORKDIR /app/client
RUN npm ci
COPY client/ ./
RUN npm run build

# Production server
FROM node:25-alpine
WORKDIR /usr/src/app

# Install server dependencies
COPY server/package*.json ./
RUN npm ci --omit=dev

# Copy server source
COPY server/ ./

# Copy built React assets
COPY --from=builder /app/client/build ./public

# Create data directory for SQLite
RUN mkdir -p ./data

ENV NODE_ENV=production
ENV PORT=5000

EXPOSE 5000
CMD ["node", "index.js"]