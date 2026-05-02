FROM node:20-alpine AS builder

WORKDIR /app

# Add build arg for API URL (default to Cloud Run backend)
ARG VITE_API_URL=https://nse-analyzer-backend-648734838410.us-central1.run.app
ENV VITE_API_URL=$VITE_API_URL

COPY package*.json ./
RUN npm install

COPY . .
RUN npm run build

FROM nginx:alpine

# Copy built files to nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Create nginx config that listens on $PORT (default 8080 for Cloud Run)
RUN echo 'server { listen 8080; location / { root /usr/share/nginx/html; index index.html; try_files $uri $uri/ /index.html; } }' > /etc/nginx/conf.d/default.conf

EXPOSE 8080

CMD ["nginx", "-g", "daemon off;"]
