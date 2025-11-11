# Stage 1: Build React client
FROM node:20-alpine AS client-build
WORKDIR /client
COPY ../client/package*.json ./
RUN npm ci
COPY ../client ./
RUN npm run build

# Stage 2: Production server + static assets
FROM node:20-alpine
WORKDIR /usr/src/app
# Server dependencies
COPY package*.json ./
RUN npm ci --omit=dev
# Copy server source
COPY . .
# Copy built React assets into ./public
COPY --from=client-build /client/build ./public
ENV NODE_ENV=production
ENV PORT=5000
# SQLite path will be ./data/database.sqlite (persisted via mounted disk)
EXPOSE 5000
CMD ["node", "index.js"]