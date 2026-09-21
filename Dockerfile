# Install dependencies only when needed 

FROM node:16-alpine AS base 

  

RUN apk add --no-cache libc6-compat 

WORKDIR /base 

COPY package*.json ./ 

RUN npm install --frozen-lockfile 

  

# If using npm with a `package-lock.json` comment out above and use below instead 

# COPY package.json package-lock.json ./  

  

# Rebuild the source code only when needed 

FROM node:16-alpine AS builder 

WORKDIR /builder 

COPY --from=base /base/node_modules ./node_modules 

COPY . . 

  

RUN npm run build 

  

# Production image, copy all the files and run next 

FROM node:16-alpine AS development 

  

RUN apk update && apk add bash && apk add vim 

  

WORKDIR /app 

ENV NODE_ENV=$TARGET 

# Copying source files 

COPY . . 

  

COPY --from=base /base/node_modules ./node_modules 

EXPOSE $PORT 

  

ENTRYPOINT [ "npm", "run" ] 

  

# Production image, copy all the files and run next 

FROM node:16-alpine AS production 

  

RUN apk update && apk add bash && apk add vim 

  

WORKDIR /app 

ENV NODE_ENV=$TARGET 

# Copying source files 

COPY . . 

  

COPY --from=base /base/node_modules ./node_modules 

COPY --from=builder /builder/.next ./.next 

  

EXPOSE $PORT 

 

ENTRYPOINT [ "npm", "run" ] 
