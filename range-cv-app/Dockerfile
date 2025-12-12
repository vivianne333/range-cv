# --- Build stage ---
FROM node:20-alpine AS build
WORKDIR /app
COPY package.json tsconfig.json ./
COPY index.html ./
COPY src ./src
RUN npm ci
RUN npm run build

# --- Runtime stage ---
FROM node:20-alpine AS runtime
WORKDIR /app
# Vite is used only to serve the built dist via `vite preview`
RUN npm i -g vite@5
COPY --from=build /app/dist ./dist
EXPOSE 5173
CMD ["vite", "preview", "--host", "0.0.0.0", "--port", "5173"]