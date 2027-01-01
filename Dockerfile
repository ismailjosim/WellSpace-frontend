# ==========================================
# Stage 1: Base Node + pnpm setup
# ==========================================
FROM node:22-alpine AS base
WORKDIR /app
RUN corepack enable

# ==========================================
# Stage 2: Install Dependencies (Cached)
# ==========================================
FROM base AS deps
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# ==========================================
# Stage 3: Build Next.js App
# ==========================================
FROM deps AS builder
ARG NEXT_PUBLIC_BACKEND_API_URL=http://localhost:5000/api/v1
ENV NEXT_PUBLIC_BACKEND_API_URL=$NEXT_PUBLIC_BACKEND_API_URL
ENV NEXT_TELEMETRY_DISABLED=1

COPY . .
RUN pnpm run build

# ==========================================
# Stage 4: Minimal Standalone Production Image
# ==========================================
FROM node:22-alpine AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV NEXT_TELEMETRY_DISABLED=1
ENV PORT=3000
ENV HOSTNAME="0.0.0.0"

RUN addgroup --system --gid 1001 nodejs \
 && adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs

EXPOSE 3000

HEALTHCHECK --interval=30s --timeout=5s --start-period=20s --retries=3 \
  CMD node -e "fetch('http://127.0.0.1:' + (process.env.PORT || 3000) + '/').then(r => process.exit(r.status < 500 ? 0 : 1)).catch(() => process.exit(1))"

CMD ["node", "server.js"]
