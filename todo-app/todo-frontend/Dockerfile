FROM node:24 AS build-stage

WORKDIR /usr/src/app

COPY . .

RUN npm ci

# Vite inlines the backend URL at build time, so it must be set before `npm run build`.
# Default /api goes through the nginx reverse proxy; for exercise 12.13 build with
# --build-arg VITE_BACKEND_URL=http://localhost:3000
ARG VITE_BACKEND_URL=/api
ENV VITE_BACKEND_URL=$VITE_BACKEND_URL

RUN npm test

RUN npm run build

FROM nginx:1.27-alpine

COPY --from=build-stage /usr/src/app/dist /usr/share/nginx/html
