# Docker Setup for Army Proxy

This directory contains Docker configuration files for running the Army Proxy application with PostgreSQL database.

## Files

- `init/01-init.sql` - Database initialization script that runs when PostgreSQL starts for the first time
- `docker-compose.yml` - Production setup with built React app
- `docker-compose.dev.yml` - Development setup (database only)

## Usage

### Prerequisites

- Docker and Docker Compose installed on your system

### 🚀 Production Setup (Full Stack)

**Use this for:**
- Production deployments
- Testing the complete production build
- CI/CD pipelines
- Staging environments

```bash
# Start both database and production React app
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### 🛠️ Development Setup (Database Only)

**Use this for:**
- Local development
- Hot reloading
- Debugging
- Faster development cycle

```bash
# Start only the database
docker-compose -f docker-compose.dev.yml up -d

# Run React app locally with hot reloading
npm run dev

# Stop database
docker-compose -f docker-compose.dev.yml down
```

### Services

- **PostgreSQL Database**: Available on port 5432
  - Database: `army_proxy`
  - User: `army_user`
  - Password: `army_password`

- **React Application**: Available on port 3000
  - URL: http://localhost:3000

### Database Management

To connect to the PostgreSQL database directly:

```bash
# Using docker exec
docker exec -it army-proxy-postgres psql -U army_user -d army_proxy

# Or using psql from host (if installed)
psql -h localhost -p 5432 -U army_user -d army_proxy
```

### Data Persistence

Database data is persisted in a Docker volume named `postgres_data`. To completely reset the database:

```bash
docker-compose down -v
```

This will remove the database volume and all data.
