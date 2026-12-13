FROM node:24-alpine
WORKDIR /app
COPY relay.cjs .
USER node
EXPOSE 28137/udp
CMD ["node","relay.cjs"]
