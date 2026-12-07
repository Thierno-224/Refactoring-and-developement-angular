FROM node:22-bookworm AS build

WORKDIR /app

COPY package-lock.json package.json ./

RUN npm ci

COPY . .

RUN npm run build

FROM nginx:stable-alpine AS runtime

COPY --from=build /app/dist/olympic-games-starter /usr/share/nginx/html/

COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
