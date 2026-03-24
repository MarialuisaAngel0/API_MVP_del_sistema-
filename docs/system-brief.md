# System Brief — Medical Appointments API

## Nombre del sistema
**Medical Appointments API** — Sistema de gestión de citas médicas

## Problema que resuelve
Los centros médicos pequeños y medianos gestionan sus citas de forma manual (llamadas telefónicas, hojas de cálculo), lo que genera:
- Citas duplicadas o conflictos de horario
- Pacientes sin confirmación de su cita
- Pérdida de historial de consultas
- Dificultad para que los médicos vean su agenda

La API centraliza el flujo de agendamiento, permitiendo crear, confirmar, consultar y cancelar citas de manera programática.

## Scope (MVP)

### ✅ En scope
- Crear citas médicas con validación de datos
- Consultar citas por ID o por filtros (email, estado, médico)
- Actualizar el estado de una cita (scheduled → confirmed → completed)
- Cancelar citas
- Listar médicos disponibles con filtro por especialidad

### ❌ Fuera de scope (futuras versiones)
- Autenticación/autorización (JWT, roles)
- Verificación de disponibilidad por horario del médico
- Notificaciones por email/SMS
- Pagos en línea
- Persistencia en base de datos (MVP usa memoria)
- Frontend / aplicación móvil

## Flujo principal de negocio

1. El paciente consulta los médicos disponibles (`GET /api/doctors`)
2. El paciente crea una cita con un médico (`POST /api/appointments`)
3. La cita queda en estado `scheduled`
4. El médico/administrador confirma la cita (`PATCH /api/appointments/:id/status`)
5. Tras la consulta, se marca como `completed`
6. En cualquier momento, la cita puede cancelarse

## Stack técnico
- **Lenguaje:** JavaScript (Node.js 18+)
- **Framework:** Express 4.x
- **Almacenamiento:** In-memory (arreglos JS)
- **Documentación:** OpenAPI 3.0

## Versión
MVP v1.0.0
