# Arquitectura del Sistema — Medical Appointments API

## Descripción general

El sistema sigue una arquitectura **REST API en capas** (Layered Architecture), donde cada capa tiene una responsabilidad única y bien definida. Para el MVP se optó por almacenamiento en memoria para simplificar el despliegue y enfocarse en el flujo de negocio.

---

## Diagrama de arquitectura

```mermaid
graph TD
    Client["🌐 Cliente (curl / Postman / Frontend)"]

    subgraph API["API — Node.js + Express"]
        Router["📡 Router Layer\n/api/appointments\n/api/doctors"]
        Middleware["🛡️ Middleware Layer\nValidación de entrada\nManejo de errores"]
        Controller["⚙️ Controller Layer\nLógica de negocio\nReglas de estado"]
        Store["🗄️ Data Store\nIn-memory (MVP)"]
    end

    Client -->|HTTP Request| Router
    Router --> Middleware
    Middleware --> Controller
    Controller --> Store
    Store -->|datos| Controller
    Controller -->|JSON Response| Client
```

---

## Diagrama de flujo — Crear cita

```mermaid
sequenceDiagram
    participant P as Paciente
    participant API as API Express
    participant V as Validación
    participant C as Controller
    participant DB as Store (memoria)

    P->>API: POST /api/appointments
    API->>V: Validar campos requeridos
    alt Datos inválidos
        V-->>P: 400 Bad Request + errores
    else Datos válidos
        V->>C: Procesar solicitud
        C->>DB: Buscar doctor por ID
        alt Doctor no existe
            C-->>P: 404 Doctor no encontrado
        else Doctor disponible
            C->>DB: Crear cita con status=scheduled
            DB-->>C: Cita creada con UUID
            C-->>P: 201 Created + datos de cita
        end
    end
```

---

## Diagrama de estados de una cita

```mermaid
stateDiagram-v2
    [*] --> scheduled : POST /appointments
    scheduled --> confirmed : PATCH status=confirmed
    scheduled --> cancelled : PATCH status=cancelled / DELETE
    confirmed --> completed : PATCH status=completed
    confirmed --> cancelled : PATCH status=cancelled / DELETE
    completed --> [*]
    cancelled --> [*]
```

---

## Responsabilidades por capa

| Capa          | Archivo(s)                        | Responsabilidad                                         |
|---------------|-----------------------------------|---------------------------------------------------------|
| **Router**    | `routes/appointments.js`          | Registrar rutas HTTP y conectar con middleware/controller|
| **Middleware**| `middleware/validation.js`        | Validar entradas antes de llegar al controlador         |
| **Controller**| `controllers/appointmentsController.js` | Ejecutar lógica de negocio, manejar errores       |
| **Store**     | `models/store.js`                 | Persistencia temporal en arreglos en memoria            |

---

## Decisión arquitectónica principal

**Almacenamiento en memoria (in-memory) en lugar de base de datos**

Para el MVP se eligió un store en memoria (arreglos JS) en lugar de una base de datos como PostgreSQL o MongoDB.

**Justificación:**
- ✅ Elimina la necesidad de instalar y configurar una BD para ejecutar el proyecto
- ✅ Simplifica el despliegue y las pruebas locales
- ✅ Permite enfocarse en el diseño del contrato de API y las reglas de negocio
- ⚠️ Los datos no persisten entre reinicios del servidor (aceptable en MVP)

**Camino de evolución:** En una versión productiva se sustituiría `store.js` por un repositorio que se conecte a PostgreSQL, manteniendo la misma interfaz de controladores (Open/Closed Principle).

---

## Decisión secundaria — Validación en middleware

Se separó la validación de entrada en una capa de middleware (`validation.js`) en lugar de incluirla dentro de los controladores.

**Justificación:**
- Responsabilidad única: los controladores solo ejecutan lógica de negocio
- Reutilizable: el mismo middleware puede usarse en múltiples rutas
- Fácil de extender: agregar nuevas validaciones sin tocar el controller
