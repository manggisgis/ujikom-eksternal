const API_URL = "http://localhost:3000/api/categories";

async function testBackend() {
  try {
    console.log("Testing GET /api/categories...");
    let res = await fetch(API_URL);
    if (!res.ok) throw new Error(`GET failed: ${res.statusText}`);
    let data = await res.json();
    console.log("GET Success:", data);

    console.log("Testing POST /api/categories...");
    const newCat = { name: "Test Category " + Date.now() };
    res = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newCat),
    });
    if (!res.ok) throw new Error(`POST failed: ${res.statusText}`);
    data = await res.json();
    console.log("POST Success:", data);
    const newId = data.id;

    console.log("Testing DELETE /api/categories/" + newId + "...");
    res = await fetch(`${API_URL}/${newId}`, { method: "DELETE" });
    if (!res.ok) throw new Error(`DELETE failed: ${res.statusText}`);
    data = await res.json();
    console.log("DELETE Success:", data);
  } catch (error) {
    console.error("Test Failed:", error.message);
  }
}

testBackend();
