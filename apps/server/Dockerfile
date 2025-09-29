FROM node:20-bullseye-slim AS build
WORKDIR /app
COPY . .
# Install deps and pre-generate Prisma client during build
RUN cd apps/server \
  && npm install \
  && npx prisma generate --schema=./prisma/schema.prisma \
  && npm run build

FROM node:20-bullseye-slim AS runner
WORKDIR /app
ENV NODE_ENV=production
# Ensure system libs for Prisma engines
RUN apt-get update && apt-get install -y --no-install-recommends \
    openssl ca-certificates && rm -rf /var/lib/apt/lists/*
COPY --from=build /app/apps/server/dist ./dist
COPY --from=build /app/apps/server/package.json ./package.json
# Ensure Prisma schema exists for npm postinstall
COPY --from=build /app/apps/server/prisma ./prisma
RUN npm install --omit=dev --prefer-offline --no-audit --no-fund
# Copy pre-generated Prisma client and engines
COPY --from=build /app/apps/server/node_modules/.prisma /app/node_modules/.prisma
COPY --from=build /app/apps/server/node_modules/@prisma /app/node_modules/@prisma
EXPOSE 3001
CMD ["node", "dist/main.js"]


