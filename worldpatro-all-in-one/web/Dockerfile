FROM node:22-alpine
WORKDIR /app
COPY package.json .
RUN npm install
COPY . .
ENV API_ORIGIN=http://api:8000
RUN npm run build
CMD ["npm","start"]