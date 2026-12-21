// Sends a website enquiry to the /api/enquiry route, which forwards it to
// the Marketing Potter Google Sheet. Throws if the enquiry was not saved,
// so forms only show a success message when the lead is actually recorded.
export async function submitEnquiry(payload) {
  const response = await fetch("/api/enquiry", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      ...payload,
      page: typeof window !== "undefined" ? window.location.pathname : "",
    }),
  });

  if (!response.ok) {
    throw new Error("Enquiry could not be saved");
  }

  return response.json().catch(() => ({ ok: true }));
}

export const ENQUIRY_ERROR_MESSAGE =
  "Sorry, your enquiry could not be sent. Please WhatsApp us on +91 76683 62967 or email contact.marketingpotter@gmail.com.";
