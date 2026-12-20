const site = 'https://vivekgowdabn.vercel.app';
const inbox = 'vivekgowdabn444@gmail.com';
const reasons = ['Freelance project', 'Role / Opportunity', 'Just saying hi'];

export async function POST(request) {
  const fail = (status) => Response.json({ sent: false }, { status });
  if (request.headers.get('origin') !== new URL(request.url).origin) return fail(403);
  if (!request.headers.get('content-type')?.startsWith('application/json')) return fail(415);
  if (Number(request.headers.get('content-length')) > 16384) return fail(413);

  const data = await request.json().catch(() => null);
  if (!data || data.website) return fail(400);
  const field = (key) => typeof data[key] === 'string' ? data[key].trim() : '';
  const name = field('name');
  const email = field('email');
  const phone = field('phone');
  const reason = field('reason');
  const message = field('message');
  if (
    !name || name.length > 100 || /[\r\n]/.test(name) ||
    email.length > 254 || !/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) ||
    phone.length > 40 || !reasons.includes(reason) ||
    !message || message.length > 3000
  ) return fail(400);

  try {
    const response = await fetch(`https://formsubmit.co/ajax/${inbox}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json', Referer: `${site}/` },
      body: JSON.stringify({
        name, email, phone, reason, message,
        _subject: `Portfolio: ${reason}`,
        _template: 'table',
      }),
      // Delivery can finish before the provider returns its acknowledgement.
      signal: AbortSignal.timeout(120000),
    });
    if (!response.ok) return fail(502);
    const result = await response.json();
    if (/activat|confirm|verif/i.test(result.message)) return fail(503);
    if (result.success !== true && result.success !== 'true') return fail(502);
    return Response.json({ sent: true });
  } catch (error) {
    return fail(error.name === 'TimeoutError' ? 504 : 502);
  }
}
