FROM node:18-alpine

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install

COPY . .

EXPOSE 5000

# Structured logging naturally works with Docker's output capture mechanism
CMD ["npm", "start"]
