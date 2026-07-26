# Pullstack Agency

A lightweight agency landing page built with Vite and vanilla JavaScript.

## Development

The Alloy development environment runs entirely in Docker:

```sh
docker compose -f docker-compose.alloy.yaml up
```

The site is available on port `3000`. Dependencies are installed into a Docker
volume, so no host Node.js installation is required.
