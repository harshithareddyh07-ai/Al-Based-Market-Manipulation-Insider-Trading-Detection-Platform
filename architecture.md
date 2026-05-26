```mermaid
graph TD
    Client[React Frontend] -->|REST API| API[FastAPI Backend]
    
    API -->|Read/Write| DB[(PostgreSQL Database)]
    API -->|Inference| AI[AI Models / Scikit-Learn]
    
    subgraph Backend Services
        API
        AI
        AlertEngine[Alerting Engine]
    end
    
    AlertEngine -->|Trigger| API
```
