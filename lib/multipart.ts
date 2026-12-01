function failure(code: string, status = 400) {
  return Response.json({ error: code }, { status });
}

export async function readMultipart(request: Request, maxBytes: number) {
  const origin = request.headers.get("origin");
  const url = new URL(request.url);
  // Next may normalize a loopback address to localhost in the route URL.
  const host = request.headers.get("host");
  if (origin && origin !== url.origin && (!host || origin !== `${url.protocol}//${host}`)) {
    return failure("invalid", 403);
  }
  if (!request.headers.get("content-type")?.startsWith("multipart/form-data;")) {
    return failure("invalid");
  }
  if (Number(request.headers.get("content-length")) > maxBytes) {
    return failure("fileSize", 413);
  }

  try {
    // Bound the actual body too: clients can omit or misstate Content-Length.
    const reader = request.body?.getReader();
    if (!reader) return failure("invalid");
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        await reader.cancel();
        return failure("fileSize", 413);
      }
      chunks.push(value);
    }
    return await new Response(Buffer.concat(chunks), {
      headers: { "Content-Type": request.headers.get("content-type")! },
    }).formData();
  } catch {
    return failure("invalid");
  }
}
