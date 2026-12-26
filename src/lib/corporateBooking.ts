import {
  CORPORATE_SHEET_ID,
  CORPORATE_SHEET_WEBHOOK_URL,
} from "../config/links";

export interface CorporateBookingPayload {
  name: string;
  company: string;
  email: string;
  phone: string;
  date: string;
  guests: string;
  occasion: string;
  notes: string;
}

export interface CorporateBookingResponse {
  ok: boolean;
  row?: number;
  error?: string;
}

export async function submitCorporateBookingToSheet(
  payload: CorporateBookingPayload,
): Promise<CorporateBookingResponse> {
  if (!CORPORATE_SHEET_WEBHOOK_URL) {
    throw new Error(
      "Google Sheet webhook is not configured yet. Deploy google-apps-script/corporate-booking.gs from your sheet and set VITE_CORPORATE_SHEET_URL.",
    );
  }

  const body = JSON.stringify({
    timestamp: new Date().toISOString(),
    spreadsheetId: CORPORATE_SHEET_ID,
    ...payload,
    sourceUrl: typeof window !== "undefined" ? window.location.href : "",
  });

  // Use text/plain so browsers send a CORS-safelisted simple POST request
  // (Google Apps Script Web Apps do not answer OPTIONS preflight requests).
  const response = await fetch(CORPORATE_SHEET_WEBHOOK_URL, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=utf-8",
    },
    body,
    redirect: "follow",
  });

  if (!response.ok) {
    throw new Error(`Sheet webhook returned HTTP ${response.status}.`);
  }

  const text = await response.text();
  try {
    const parsed = JSON.parse(text) as CorporateBookingResponse;
    if (!parsed.ok) {
      throw new Error(parsed.error || "Could not save corporate booking to sheet.");
    }
    return parsed;
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new Error(
        "Unexpected response from Apps Script. Make sure the Web App is deployed with access set to Anyone.",
      );
    }
    throw error;
  }
}
