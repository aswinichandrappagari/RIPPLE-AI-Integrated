# RIPPLE Backend — Java 21 + Spring Boot 3 + PostgreSQL + Spring AI

Production-oriented backend foundation for **RIPPLE — See Beyond One Change**.

## Quick Start with Docker Compose
```bash
cp .env.example .env
docker compose up --build
```
- API Base URL: `http://localhost:8080/api/v1`
- Swagger UI: `http://localhost:8080/swagger-ui.html`
- Health Check: `http://localhost:8080/actuator/health`

## Note on Demo Mode
`AI_PROVIDER=demo` is enabled by default so the backend starts cleanly without an OpenAI API key. Set `AI_PROVIDER=openai` and `AI_API_KEY=...` to enable live Spring AI calls.
