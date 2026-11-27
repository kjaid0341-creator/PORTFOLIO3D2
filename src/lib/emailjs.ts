import emailjs from '@emailjs/browser';

const EMAILJS_PUBLIC_KEY =
  import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'yNFMHohSRLPLSif8P';
const EMAILJS_SERVICE_ID =
  import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_n3fiqfa';
const EMAILJS_TEMPLATE_ID =
  import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_mbig5hv';

export interface ContactEmailPayload {
  name: string;
  email: string;
  message: string;
}

export async function sendContactEmail({
  name,
  email,
  message,
}: ContactEmailPayload) {
  return emailjs.send(
    EMAILJS_SERVICE_ID,
    EMAILJS_TEMPLATE_ID,
    {
      from_name: name,
      name,
      from_email: email,
      email,
      reply_to: email,
      to_name: 'Safak Ali',
      title: `Portfolio inquiry from ${name}`,
      message,
    },
    {
      publicKey: EMAILJS_PUBLIC_KEY,
    }
  );
}
