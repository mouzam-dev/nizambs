import { NextResponse } from 'next/server';

type Payload = {
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  interest?: string;
  enquiry?: string;
  message?: string;
  website?: string; // honeypot
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  let body: Payload;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid request body.' }, { status: 400 });
  }

  // Honeypot: silently accept so bots do not learn anything.
  if (body.website) {
    return NextResponse.json({ ok: true });
  }

  const name = body.name?.trim() ?? '';
  const email = body.email?.trim() ?? '';
  const message = body.message?.trim() ?? '';

  const errors: string[] = [];
  if (name.length < 2) errors.push('a name');
  if (!emailPattern.test(email)) errors.push('a valid email address');
  if (message.length < 12) errors.push('a short description of the problem');

  if (errors.length) {
    return NextResponse.json(
      { error: `Please include ${errors.join(', ')}.` },
      { status: 422 },
    );
  }

  // Delivery integration point.
  // Wire this to your CRM, transactional email provider or ticketing system —
  // e.g. an HTTP call to HubSpot/Salesforce, or an SMTP send. Nothing is
  // transmitted anywhere until that integration is added deliberately.
  console.info('[contact] enquiry received', {
    name,
    email,
    company: body.company?.trim() || null,
    interest: body.interest || null,
    enquiry: body.enquiry || null,
    length: message.length,
  });

  return NextResponse.json({ ok: true });
}
