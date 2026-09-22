FROM node:22-alpine

WORKDIR /app
COPY server.js ./

# The platform runs every app as this unprivileged user with a read only root
# filesystem, so the files have to be readable by it and anything the app
# writes belongs under /data or /tmp.
USER 10001:10001

EXPOSE 8080
CMD ["node", "server.js"]
