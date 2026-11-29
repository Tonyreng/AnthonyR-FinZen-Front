FROM ghcr.io/pnpm/pnpm:12.23.0-alpine AS package-manager
FROM ghcr.io/pnpm/pnpm:12.23.0 AS browser-package-manager

FROM node:26.13.1-alpine AS build
COPY --from=package-manager /opt/pnpm /opt/pnpm
RUN ln -s /opt/pnpm/pnpm /usr/local/bin/pnpm
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY index.html tsconfig.json vite.config.ts ./
COPY src ./src
RUN pnpm run build

FROM mcr.microsoft.com/playwright:v1.64.1-noble AS browser-test
COPY --from=browser-package-manager /opt/pnpm /opt/pnpm
RUN ln -s /opt/pnpm/pnpm /usr/local/bin/pnpm
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile
COPY playwright.config.ts ./
COPY tests ./tests
ENTRYPOINT ["pnpm", "test:browser"]

FROM nginx:1.31.10-alpine
COPY --from=build /app/dist /usr/share/nginx/html
