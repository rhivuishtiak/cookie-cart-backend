FROM node:16-alpine As dev

ARG NODE_ENV=dev
ENV NODE_ENV=${NODE_ENV}

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install --legacy-peer-deps

COPY . .

RUN npm run build

FROM node:16-alpine As prod

ARG NODE_ENV=prod
ENV NODE_ENV=${NODE_ENV}
# All other environment variables will be loaded from .env.prod

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install --only=production

COPY --from=dev /usr/src/app/dist ./dist
COPY --from=dev /usr/src/app/node_modules ./node_modules

CMD ["node", "dist/main"]

FROM node:16-alpine As stg

ARG NODE_ENV=stg
ENV NODE_ENV=${NODE_ENV}
# All other environment variables will be loaded from .env.stg

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install --only=production

COPY --from=dev /usr/src/app/dist ./dist
COPY --from=dev /usr/src/app/node_modules ./node_modules

CMD ["node", "dist/main"] 