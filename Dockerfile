# base image
FROM node:19-alpine

# app folder
WORKDIR /app

# copy project
COPY . .

# app port
EXPOSE 8080

# install packages
RUN npm install

# start app
CMD ["npm","start"]