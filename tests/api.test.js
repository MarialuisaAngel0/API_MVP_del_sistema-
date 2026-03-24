/**
 * Tests manuales de la API — Medical Appointments
 * Ejecutar con: node tests/api.test.js
 * (Requiere que la API esté corriendo en localhost:3000)
 */

const BASE_URL = "http://localhost:3000";
let createdId = null;
let passed = 0;
let failed = 0;

async function request(method, path, body) {
  const opts = {
    method,
    headers: { "Content-Type": "application/json" },
  };
  if (body) opts.body = JSON.stringify(body);
  const res = await fetch(`${BASE_URL}${path}`, opts);
  const data = await res.json();
  return { status: res.status, data };
}

function assert(label, condition, detail = "") {
  if (condition) {
    console.log(`  ✅ ${label}`);
    passed++;
  } else {
    console.log(`  ❌ ${label}${detail ? " — " + detail : ""}`);
    failed++;
  }
}

async function runTests() {
  console.log("\n🧪 Medical Appointments API — Tests\n");

  // ── Health ──────────────────────────────────────────────────────────────────
  console.log("── GET /health");
  const health = await request("GET", "/health");
  assert("Retorna 200", health.status === 200);
  assert("status = ok", health.data.status === "ok");

  // ── Doctors ─────────────────────────────────────────────────────────────────
  console.log("\n── GET /api/doctors");
  const docs = await request("GET", "/api/doctors");
  assert("Retorna 200", docs.status === 200);
  assert("Retorna array de médicos", Array.isArray(docs.data.data));
  assert("Existen al menos 3 médicos", docs.data.data.length >= 3);

  console.log("\n── GET /api/doctors/doc-001");
  const doc = await request("GET", "/api/doctors/doc-001");
  assert("Retorna 200", doc.status === 200);
  assert("Médico correcto", doc.data.data.id === "doc-001");

  console.log("\n── GET /api/doctors/NOEXISTE");
  const docNF = await request("GET", "/api/doctors/NOEXISTE");
  assert("Retorna 404", docNF.status === 404);

  // ── Crear cita válida ────────────────────────────────────────────────────────
  console.log("\n── POST /api/appointments (válido)");
  const create = await request("POST", "/api/appointments", {
    patientName:  "Juan García",
    patientEmail: "juan@test.com",
    doctorId:     "doc-001",
    date:         "2027-06-15T10:00:00",
    reason:       "Dolor de cabeza recurrente",
  });
  assert("Retorna 201", create.status === 201);
  assert("status = scheduled", create.data.data?.status === "scheduled");
  assert("Tiene ID", !!create.data.data?.id);
  createdId = create.data.data?.id;

  // ── Validación 400 ──────────────────────────────────────────────────────────
  console.log("\n── POST /api/appointments (email inválido → 400)");
  const bad = await request("POST", "/api/appointments", {
    patientName:  "Ana",
    patientEmail: "no-es-email",
    doctorId:     "doc-001",
    date:         "2027-01-01T09:00:00",
    reason:       "Chequeo",
  });
  assert("Retorna 400", bad.status === 400);
  assert("Incluye errores", Array.isArray(bad.data.errors));

  // ── Doctor no existe → 404 ──────────────────────────────────────────────────
  console.log("\n── POST /api/appointments (doctorId inexistente → 404)");
  const noDoc = await request("POST", "/api/appointments", {
    patientName:  "Pedro",
    patientEmail: "pedro@test.com",
    doctorId:     "doc-999",
    date:         "2027-01-01T09:00:00",
    reason:       "Revisión anual",
  });
  assert("Retorna 404", noDoc.status === 404);

  // ── Consultar cita ──────────────────────────────────────────────────────────
  console.log("\n── GET /api/appointments/:id");
  if (createdId) {
    const get = await request("GET", `/api/appointments/${createdId}`);
    assert("Retorna 200", get.status === 200);
    assert("ID correcto", get.data.data?.id === createdId);
  }

  // ── Actualizar estado ────────────────────────────────────────────────────────
  console.log("\n── PATCH /api/appointments/:id/status → confirmed");
  if (createdId) {
    const patch = await request("PATCH", `/api/appointments/${createdId}/status`, { status: "confirmed" });
    assert("Retorna 200", patch.status === 200);
    assert("status = confirmed", patch.data.data?.status === "confirmed");
  }

  // ── PATCH status inválido ───────────────────────────────────────────────────
  console.log("\n── PATCH status inválido → 400");
  if (createdId) {
    const badPatch = await request("PATCH", `/api/appointments/${createdId}/status`, { status: "INVALIDO" });
    assert("Retorna 400", badPatch.status === 400);
  }

  // ── Listar citas ─────────────────────────────────────────────────────────────
  console.log("\n── GET /api/appointments");
  const list = await request("GET", "/api/appointments");
  assert("Retorna 200", list.status === 200);
  assert("Retorna array", Array.isArray(list.data.data));

  // ── Cancelar cita ─────────────────────────────────────────────────────────────
  console.log("\n── DELETE /api/appointments/:id");
  if (createdId) {
    const del = await request("DELETE", `/api/appointments/${createdId}`);
    assert("Retorna 200", del.status === 200);
    assert("status = cancelled", del.data.data?.status === "cancelled");
  }

  // ── GET cita inexistente ──────────────────────────────────────────────────────
  console.log("\n── GET /api/appointments/NOEXISTE → 404");
  const nf = await request("GET", "/api/appointments/NOEXISTE");
  assert("Retorna 404", nf.status === 404);

  // ── Resumen ───────────────────────────────────────────────────────────────────
  console.log(`\n${"─".repeat(40)}`);
  console.log(`Resultados: ${passed} ✅ pasaron  |  ${failed} ❌ fallaron`);
  if (failed === 0) console.log("🎉 Todos los tests pasaron\n");
  else console.log("⚠️  Algunos tests fallaron — revisa la API\n");
}

runTests().catch((err) => {
  console.error("\n❌ Error conectando a la API:", err.message);
  console.error("   Asegúrate de que la API esté corriendo: npm start\n");
  process.exit(1);
});
