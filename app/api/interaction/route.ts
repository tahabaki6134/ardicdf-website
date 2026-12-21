// Coarse contact diagnostics for deployments without custom analytics events.
// Never log an unvalidated field, a URL, a customer identifier or the request body.
const actions = new Set(["phone_click", "email_click", "whatsapp_click", "start_project_click",
  "project_enquiry_start", "project_enquiry_success", "project_enquiry_error"]);
const contexts = new Set(["header", "footer", "page", "floating", "facade", "form",
  "validation", "verification", "response", "timeout", "network", "file_read"]);

export async function POST(request: Request) {
  const headers = request.headers;
  const action = headers.get("x-ardic-action") || "";
  const context = headers.get("x-ardic-context") || "";
  const language = headers.get("x-ardic-language") || "";
  if (headers.get("origin") !== new URL(request.url).origin || !actions.has(action) ||
    !contexts.has(context) || !/^(tr|en|de|fr|ar|ru)$/.test(language)) {
    return new Response(null, { status: 400 });
  }
  console.info("contact_event", action, context, language);
  return new Response(null, { status: 204 });
}
