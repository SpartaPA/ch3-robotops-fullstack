FROM node:24-bookworm-slim AS web
WORKDIR /web
COPY web/package*.json ./
RUN npm ci
COPY web/ .
RUN npm run build

FROM python:3.12-slim
WORKDIR /srv
COPY api/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY api/ ./api/
COPY --from=web /web/out ./site
USER 65534:65534
ENV PORT=8000
CMD ["sh","-c","exec uvicorn api.main:app --host 0.0.0.0 --port \"$PORT\""]
