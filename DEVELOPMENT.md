# Development Guide

This guide explains how to use the npm scripts for different development and production workflows.

## 🛠️ Development Workflow

### Quick Start (Recommended)
```bash
# Start database + React app with hot reloading
npm run dev:full

# Stop everything
npm run dev:stop
```

### Step-by-Step Development
```bash
# 1. Start only the database
npm run docker:dev:up

# 2. Start React app with hot reloading
npm run dev

# 3. View database logs (optional)
npm run docker:dev:logs

# 4. Connect to database (optional)
npm run db:connect

# 5. Stop database when done
npm run docker:dev:down
```

## 🚀 Production Workflow

### Build and Deploy
```bash
# Build production Docker image
npm run prod:build

# Start production environment
npm run prod:start

# View production logs
npm run docker:prod:logs

# Stop production environment
npm run prod:stop
```

### Test Production Build Locally
```bash
# Build and start production environment
npm run prod:build && npm run prod:start

# Your app will be available at http://localhost:3000
# Database at localhost:5432
```

## 📋 Available Scripts

### Development Scripts
- `npm run dev:full` - Start database + React app (recommended for development)
- `npm run dev:stop` - Stop development database
- `npm run docker:dev:up` - Start development database only
- `npm run docker:dev:down` - Stop development database
- `npm run docker:dev:logs` - View development database logs
- `npm run docker:dev:clean` - Stop and remove development database + data

### Production Scripts
- `npm run prod:build` - Build production Docker image
- `npm run prod:start` - Start production environment
- `npm run prod:stop` - Stop production environment
- `npm run docker:prod:up` - Start production services
- `npm run docker:prod:down` - Stop production services
- `npm run docker:prod:logs` - View production logs
- `npm run docker:prod:clean` - Stop and remove production services + data

### Database Scripts
- `npm run db:connect` - Connect to development database
- `npm run db:connect:prod` - Connect to production database

### Original Scripts (unchanged)
- `npm run dev` - Start React app with hot reloading
- `npm run build` - Build React app for production
- `npm run start` - Start built React app
- `npm run typecheck` - Type check TypeScript
- `npm run format` - Format code with Biome
- `npm run lint` - Lint code with Biome
- `npm run check` - Run all checks (format + lint)

## 🔄 Common Workflows

### Daily Development
```bash
# Start your day
npm run dev:full

# Make changes to your code (hot reloading enabled)
# Test database changes
npm run db:connect

# End your day
npm run dev:stop
```

### Testing Production Build
```bash
# Test production build locally
npm run prod:build
npm run prod:start

# Check if everything works at http://localhost:3000
npm run prod:stop
```

### Clean Slate (Reset Everything)
```bash
# Clean development environment
npm run docker:dev:clean

# Clean production environment
npm run docker:prod:clean
```

## 🌐 Access Points

### Development
- **React App**: http://localhost:3000 (hot reloading)
- **Database**: localhost:5432
- **Database Container**: army-proxy-postgres-dev

### Production
- **React App**: http://localhost:3000 (optimized build)
- **Database**: localhost:5432
- **Database Container**: army-proxy-postgres

## 💡 Tips

1. **Use `npm run dev:full`** for daily development - it's the fastest way to get started
2. **Use `npm run prod:build && npm run prod:start`** before deploying to test the production build
3. **Use `npm run docker:dev:clean`** if you need to reset the database completely
4. **Database data persists** between container restarts, so your data won't be lost
5. **Use `npm run db:connect`** to run SQL queries directly on the database
