FROM node:20-alpine AS build
WORKDIR /app
COPY . .
RUN cd apps/web && npm install && npm run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
COPY --from=build /app/apps/web/.next ./.next
COPY --from=build /app/apps/web/package.json ./package.json
RUN npm install --omit=dev --prefer-offline --no-audit --no-fund
EXPOSE 3000
CMD ["npm", "run", "start"]


