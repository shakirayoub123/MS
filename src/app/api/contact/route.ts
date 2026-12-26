export async function POST(request: Request) {
  const data = await request.json();
  // TODO: validate and send email / store lead
  return Response.json({ ok: true, received: data });
}
