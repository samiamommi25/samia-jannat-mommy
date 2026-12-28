import type { ContactInput } from "./contact-schema";

// EmailJS identifiers. These are public by design: EmailJS expects them in the browser.
const EMAILJS = {
  publicKey: "6F38DvuXm_LntA3hl",
  serviceId: "service_0eyq7ec",
  templateId: "template_ixorepf",
};

/** Sends the contact message through EmailJS from the visitor's browser. Throws when EmailJS refuses it. */
export async function sendViaEmailJs({ name, email, subject, message }: ContactInput) {
  const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      service_id: EMAILJS.serviceId,
      template_id: EMAILJS.templateId,
      user_id: EMAILJS.publicKey,
      // Several common variable names, so the template works whichever ones it uses.
      template_params: {
        name,
        from_name: name,
        user_name: name,
        email,
        from_email: email,
        user_email: email,
        reply_to: email,
        subject,
        title: subject,
        message,
        time: new Date().toLocaleString(),
      },
    }),
  });
  if (!response.ok) {
    throw new Error(`EmailJS failed [${response.status}]: ${await response.text()}`);
  }
}
