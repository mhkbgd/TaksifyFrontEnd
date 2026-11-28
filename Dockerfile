FROM node:22-alpine

# install simple http server for serving static content
RUN npm install -g http-server

# make the 'app' folder the current working directory
WORKDIR /app

# install exactly the dependency versions in package-lock.json
COPY package*.json ./
RUN npm ci

# copy project files and folders to the current working directory (i.e. 'app' folder)
COPY . .

# backend and Google Maps settings, baked into the build
# (docker build --build-arg ROOT_API=... --build-arg GOOGLE_MAPS_API_KEY=... .)
ARG ROOT_API
ARG WEB_SOCKET
ARG BASE_URL
ARG GOOGLE_MAPS_API_KEY

# build app for production with minification
RUN npm run build

EXPOSE 8080
CMD [ "http-server", "dist" ]
