import { evaluateTransfer } from "../controls.mjs";

export async function POST(request) {
  try {
    const type = request.headers.get("content-type") || "";
    if (!type.toLowerCase().startsWith("application/json")) {
      return Response.json({ error: "Expected JSON" }, { status: 415 });
    }
    const reader = request.body?.getReader();
    if (!reader) return Response.json({ error: "Missing request body" }, { status: 400 });
    const chunks = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > 4096) {
        await reader.cancel();
        return Response.json({ error: "Request too large" }, { status: 413 });
      }
      chunks.push(value);
    }
    const bytes = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) { bytes.set(chunk, offset); offset += chunk.byteLength; }
    const input = JSON.parse(new TextDecoder().decode(bytes));
    // Fixed fictional actor; never trust actor/role fields supplied by a browser.
    // Production systems must replace this fixture with verified session identity.
    const result = evaluateTransfer("demo-analyst", input);
    return Response.json(result, { status: 200, headers: { "Cache-Control": "no-store" } });
  } catch {
    return Response.json({ error: "Invalid request" }, { status: 400 });
  }
}
