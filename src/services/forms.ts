const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
const WEB3FORMS_ENDPOINT = import.meta.env.VITE_WEB3FORMS_ENDPOINT || "https://api.web3forms.com/submit";

export interface FormSubmissionResult {
  ok: boolean;
  message: string;
}

export async function submitCateringForm(data: Record<string, string>): Promise<FormSubmissionResult> {
  if (!WEB3FORMS_ACCESS_KEY) {
    return { ok: false, message: "Form service not configured. Please set VITE_WEB3FORMS_ACCESS_KEY." };
  }

  const body = new FormData();
  body.append("access_key", WEB3FORMS_ACCESS_KEY);
  body.append("subject", "Smash Brothers Florida — Catering Inquiry");
  for (const [key, value] of Object.entries(data)) {
    body.append(key, value);
  }

  try {
    const res = await fetch(WEB3FORMS_ENDPOINT, { method: "POST", body });
    const json = await res.json().catch(() => ({}));
    if (res.ok && json.success) {
      return { ok: true, message: "Thank you! Your catering inquiry has been sent." };
    }
    return { ok: false, message: json.message || "Submission failed. Please try again." };
  } catch {
    return { ok: false, message: "Network error. Please try again later." };
  }
}

export async function subscribeNewsletter(email: string): Promise<FormSubmissionResult> {
  if (!WEB3FORMS_ACCESS_KEY) {
    return { ok: false, message: "Newsletter service not configured." };
  }

  const body = new FormData();
  body.append("access_key", WEB3FORMS_ACCESS_KEY);
  body.append("subject", "Smash Brothers Florida — Newsletter Signup");
  body.append("email", email);

  try {
    const res = await fetch(WEB3FORMS_ENDPOINT, { method: "POST", body });
    const json = await res.json().catch(() => ({}));
    if (res.ok && json.success) {
      return { ok: true, message: "Thank you for signing up!" };
    }
    return { ok: false, message: json.message || "Signup failed. Please try again." };
  } catch {
    return { ok: false, message: "Network error. Please try again later." };
  }
}
