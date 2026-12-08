const maxBytes = 16 * 1024;

export async function readBookingInput(request: Request) {
  if (request.headers.get('content-type')?.split(';')[0].trim() !== 'application/json')
    return new Response('Send JSON booking details.', {status:415});
  const origin = request.headers.get('origin');
  if (origin && origin !== new URL(request.url).origin)
    return new Response(null,{status:403});
  if (Number(request.headers.get('content-length')) > maxBytes)
    return new Response(null,{status:413});
  const reader = request.body?.getReader();
  if (!reader) return new Response(null,{status:400});
  const chunks: Uint8Array[] = [];
  let bytes = 0;
  try {
    for (;;) {
      const {done,value} = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        await reader.cancel();
        return new Response(null,{status:413});
      }
      chunks.push(value);
    }
    return JSON.parse(Buffer.concat(chunks).toString('utf8'));
  } catch {
    return new Response(null,{status:400});
  } finally {
    reader.releaseLock();
  }
}
