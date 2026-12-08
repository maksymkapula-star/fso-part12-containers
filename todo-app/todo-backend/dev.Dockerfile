FROM node:24

WORKDIR /usr/src/app

COPY --chown=node:node . .

RUN npm install

ENV DEBUG=todo-express-backend:*

USER node

# -L: legacy polling watch, file events do not cross the bind mount on Windows/WSL hosts
CMD ["npm", "run", "dev", "--", "-L"]
