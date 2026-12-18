FROM node:24-alpine

WORKDIR /app

COPY package.json package-lock.json build.mjs index.html timer.html dashboard.js dashboard.css store.js LICENSE ./
COPY api ./api
COPY server ./server

RUN npm run build

ENV HOST=0.0.0.0
ENV PORT=3000

EXPOSE 3000

CMD ["npm", "start"]
