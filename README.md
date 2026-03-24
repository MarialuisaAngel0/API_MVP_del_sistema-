# 🏥 Medical Appointments API

API REST MVP para la gestión de citas médicas. Permite a pacientes agendar, consultar y cancelar citas con médicos disponibles.

## 🚀 Inicio rápido

```bash
# Instalar dependencias
npm install

# Ejecutar en modo desarrollo
npm run dev

# Ejecutar en producción
npm start
```

La API quedará disponible en `http://localhost:3000`

---

## 📋 Endpoints implementados

| Método   | Ruta                              | Descripción                        |
|----------|-----------------------------------|------------------------------------|
| `GET`    | `/health`                         | Estado del servicio                |
| `GET`    | `/api/doctors`                    | Listar médicos (filtro: specialty) |
| `GET`    | `/api/doctors/:id`                | Obtener médico por ID              |
| `POST`   | `/api/appointments`               | **Crear cita** ✅                  |
| `GET`    | `/api/appointments`               | **Listar citas** (con filtros) ✅  |
| `GET`    | `/api/appointments/:id`           | **Consultar cita** ✅              |
| `PATCH`  | `/api/appointments/:id/status`    | **Actualizar estado** ✅           |
| `DELETE` | `/api/appointments/:id`           | Cancelar cita                      |

---

## 🧪 Ejemplos de uso

### Listar médicos
```bash
curl http://localhost:3000/api/doctors
```

### Crear una cita
```bash
curl -X POST http://localhost:3000/api/appointments \
  -H "Content-Type: application/json" \
  -d '{
    "patientName": "Juan García",
    "patientEmail": "juan@email.com",
    "doctorId": "doc-001",
    "date": "2026-12-15T10:00:00",
    "reason": "Dolor de cabeza recurrente y mareos"
  }'
```

### Consultar una cita
```bash
curl http://localhost:3000/api/appointments/{id}
```

### Actualizar estado
```bash
curl -X PATCH http://localhost:3000/api/appointments/{id}/status \
  -H "Content-Type: application/json" \
  -d '{"status": "confirmed"}'
```

### Cancelar cita
```bash
curl -X DELETE http://localhost:3000/api/appointments/{id}
```

---

## 📊 Estados de una cita

```
scheduled → confirmed → completed
    ↓
 cancelled
```

| Estado      | Descripción                          |
|-------------|--------------------------------------|
| `scheduled` | Cita agendada (estado inicial)       |
| `confirmed` | Cita confirmada por el médico        |
| `completed` | Consulta realizada                   |
| `cancelled` | Cita cancelada                       |

---

## 📁 Estructura del proyecto

```
medical-appointments-api/
├── src/
│   ├── index.js                        # Entry point
│   ├── routes/
│   │   ├── appointments.js             # Rutas de citas
│   │   └── doctors.js                  # Rutas de médicos
│   ├── controllers/
│   │   ├── appointmentsController.js   # Lógica de citas
│   │   └── doctorsController.js        # Lógica de médicos
│   ├── models/
│   │   └── store.js                    # Datos en memoria
│   └── middleware/
│       └── validation.js               # Validaciones de entrada
├── docs/
│   ├── api/openapi.yaml                # Contrato OpenAPI
│   ├── architecture.md                 # Arquitectura del sistema
│   ├── requirements.md                 # Requerimientos
│   └── system-brief.md                 # Resumen ejecutivo
├── tests/
│   └── api.test.js                     # Tests de la API
└── package.json
```

---

## 📖 Documentación

- [System Brief](docs/system-brief.md)
- [Requerimientos](docs/requirements.md)
- [Arquitectura](docs/architecture.md)
- [Contrato OpenAPI](docs/api/openapi.yaml)

---

## ⚙️ Stack tecnológico

- **Runtime:** Node.js
- **Framework:** Express 4.x
- **Almacenamiento:** In-memory (MVP)
- **Identificadores:** UUID v4
- **Documentación API:** OpenAPI 3.0
