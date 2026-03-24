# Requerimientos — Medical Appointments API

## Requerimientos funcionales

### RF-01 · Creación de cita
- El sistema debe permitir crear una cita médica con: nombre del paciente, email, ID del médico, fecha/hora y motivo de consulta.
- La fecha debe ser futura.
- El médico debe existir en el sistema.
- **Estado inicial:** `scheduled`

**Criterio de aceptación:**
- Given un paciente con datos válidos y un doctorId existente
- When envía POST /api/appointments
- Then recibe 201 con la cita creada y status=scheduled

---

### RF-02 · Consulta de cita
- El sistema debe permitir obtener una cita por su ID único.
- Si no existe, retorna 404.

---

### RF-03 · Listado de citas con filtros
- El sistema debe permitir listar citas filtrando por: email del paciente, estado, o ID del médico.

---

### RF-04 · Actualización de estado
- El sistema debe permitir cambiar el estado de una cita.
- Solo se aceptan transiciones válidas según el diagrama de estados.

**Criterio de aceptación:**
- Given una cita en estado `scheduled`
- When se envía PATCH /api/appointments/:id/status con `{"status": "confirmed"}`
- Then la cita cambia a `confirmed` y se retorna 200

---

### RF-05 · Cancelación de cita
- El sistema debe permitir cancelar una cita que no esté `completed`.
- Una cita `completed` no puede cancelarse.

---

### RF-06 · Listado de médicos
- El sistema debe listar los médicos disponibles.
- Debe soportar filtro opcional por especialidad.

---

## Requerimientos no funcionales

| ID     | Requerimiento                                              |
|--------|------------------------------------------------------------|
| RNF-01 | La API debe responder en menos de 200ms en condiciones locales |
| RNF-02 | Todas las respuestas deben ser en formato JSON             |
| RNF-03 | Todos los errores deben incluir un mensaje descriptivo     |
| RNF-04 | El contrato de API debe estar documentado en OpenAPI 3.0   |
| RNF-05 | La API debe ejecutarse sin dependencias externas (sin BD)  |

---

## Validaciones de entrada

| Campo          | Regla                                      |
|----------------|--------------------------------------------|
| `patientName`  | Requerido, string, mín. 2 caracteres       |
| `patientEmail` | Requerido, formato email válido            |
| `doctorId`     | Requerido, debe existir en el sistema      |
| `date`         | Requerido, fecha futura, formato ISO 8601  |
| `reason`       | Requerido, string, mín. 5 caracteres       |
| `status`       | Uno de: scheduled, confirmed, cancelled, completed |

---

## Códigos de respuesta HTTP

| Código | Significado                                   |
|--------|-----------------------------------------------|
| 200    | Operación exitosa                             |
| 201    | Recurso creado exitosamente                   |
| 400    | Datos de entrada inválidos                    |
| 404    | Recurso no encontrado                         |
| 409    | Conflicto (estado inválido, médico no disponible) |
| 500    | Error interno del servidor                    |
