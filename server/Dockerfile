# Build from this directory: docker build -t exam-content-server .
# The image contains data/, including answers: keep it in a private registry.
FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=production HOST=0.0.0.0 AUTH_TOKENS_FILE=/var/lib/exam/tokens.json
COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force
COPY app.js index.js ./
COPY lib lib
COPY scripts scripts
COPY data data
RUN node scripts/validate-all.mjs && mkdir -p /var/lib/exam && chown node:node /var/lib/exam
USER node
VOLUME /var/lib/exam
EXPOSE 8788
HEALTHCHECK CMD wget -qO- "http://127.0.0.1:${PORT:-8788}/api/health" || exit 1
CMD ["node", "index.js"]
