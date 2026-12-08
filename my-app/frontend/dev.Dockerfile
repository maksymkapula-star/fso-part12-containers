FROM node:24

WORKDIR /usr/src/app

COPY . .

RUN npm install

ENV WATCH_POLL=true

CMD ["npx", "webpack", "serve", "--mode", "development", "--host", "0.0.0.0", "--port", "3000"]
