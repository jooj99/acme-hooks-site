import { type DemoResponse, validateDemoRequest } from "@/lib/demo-request";

/** Validates a demo request. Nothing is stored or sent. */
export async function POST(request: Request) {
  let form: FormData;

  try {
    form = await request.formData();
  } catch {
    return Response.json({ ok: false, errors: {} } satisfies DemoResponse, { status: 400 });
  }

  const errors = validateDemoRequest(form);

  if (Object.keys(errors).length > 0) {
    return Response.json({ ok: false, errors } satisfies DemoResponse, { status: 400 });
  }

  return Response.json({ ok: true } satisfies DemoResponse);
}
