FROM node:24-alpine
WORKDIR /app
COPY relay.cjs .
USER node
EXPOSE 10000
CMD ["node","relay.cjs"]
