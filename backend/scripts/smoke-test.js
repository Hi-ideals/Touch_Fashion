/**
 * Quick end-to-end smoke test against a running server.
 * Usage: start the server (npm run dev) in one terminal, then:
 *   node scripts/smoke-test.js
 */
const BASE = process.env.SMOKE_BASE_URL || "http://localhost:5000";

let passed = 0;
let failed = 0;

async function check(name, fn) {
  try {
    await fn();
    console.log(`OK   ${name}`);
    passed++;
  } catch (err) {
    console.error(`FAIL ${name} -> ${err.message}`);
    failed++;
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

async function main() {
  await check("GET /health", async () => {
    const res = await fetch(`${BASE}/health`);
    assert(res.status === 200, `status ${res.status}`);
  });

  await check("GET /api/categories returns 9 categories", async () => {
    const res = await fetch(`${BASE}/api/categories`);
    const data = await res.json();
    assert(res.status === 200, `status ${res.status}`);
    assert(Array.isArray(data) && data.length === 9, `expected 9, got ${data.length}`);
  });

  await check("GET /api/products/school-uniforms returns products", async () => {
    const res = await fetch(`${BASE}/api/products/school-uniforms`);
    const data = await res.json();
    assert(res.status === 200, `status ${res.status}`);
    assert(data.products.length > 0, "no products returned");
  });

  await check("GET /api/products/not-a-category -> 404", async () => {
    const res = await fetch(`${BASE}/api/products/not-a-category`);
    assert(res.status === 404, `status ${res.status}`);
  });

  await check("GET /api/settings returns siteName", async () => {
    const res = await fetch(`${BASE}/api/settings`);
    const data = await res.json();
    assert(data.siteName, "missing siteName");
  });

  let adminToken;
  await check("POST /api/admin/login (seed SUPER_ADMIN)", async () => {
    const res = await fetch(`${BASE}/api/admin/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "admin@touchfashion.in", password: "ChangeMe123!" }),
    });
    const data = await res.json();
    assert(res.status === 200, `status ${res.status}`);
    assert(data.token, "no token returned");
    adminToken = data.token;
  });

  await check("GET /api/admin/me with token", async () => {
    const res = await fetch(`${BASE}/api/admin/me`, {
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert(res.status === 200, `status ${res.status}`);
  });

  await check("GET /api/admin/categories without token -> 401", async () => {
    const res = await fetch(`${BASE}/api/admin/categories`);
    assert(res.status === 401, `status ${res.status}`);
  });

  await check("POST /api/enquiries with invalid email -> 422", async () => {
    const res = await fetch(`${BASE}/api/enquiries`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "T", email: "bad", mobile: "1" }),
    });
    assert(res.status === 422, `status ${res.status}`);
  });

  console.log(`\n${passed} passed, ${failed} failed`);
  if (failed > 0) process.exit(1);
}

main();
