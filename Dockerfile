FROM node:24-bookworm-slim

WORKDIR /app
COPY package.json ./
RUN npm install

COPY tsconfig.json config.yaml ./
COPY app ./app
COPY docker/local.yaml ./local.yaml
RUN npm run build

CMD ["npm", "start"]
