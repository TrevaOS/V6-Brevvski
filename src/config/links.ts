export const NORMAL_BOOKING_URL =
  "https://www.google.com/maps/reserve/v/dine/c/d4SUiiznFFA?source=pa&opi=89978449&hl=en-IN&gei=o5sva5etMsmY4-EPr6yj-QY&rr=3&sourceurl=https://www.google.com/search?q%3DV6%2BBeer%2BBrevvski%26rlz%3D1C1UEAD_enIN1214IN1215%26oq%3DV6%2BBeer%2BBrevvski%26gs_lcrp%3DEgZjaHJvbWUyBggAEEUYOTILCAEQABgKGAsYgAQyBggCEEUYOzILCAMQABgKGAsYgAQyCwgEEAAYChgLGIAEMgsIBRAAGAoYCxiABDIGCAYQRRg8MgYIBxBFGDzSAQg1ODkzajBqN6gCALACAA%26sourceid%3Dchrome%26ie%3DUTF-8";

export const GOOGLE_MAPS_DIRECTIONS_URL =
  "https://maps.app.goo.gl/fbzAdvbpxTWBwXNA6";

export const CORPORATE_SHEET_ID =
  "1bMuxJpzRw2_nCrNpeVICL3UnY5DT77SNrMHvztd3wG4";

export const CORPORATE_SHEET_URL =
  `https://docs.google.com/spreadsheets/d/${CORPORATE_SHEET_ID}/edit?gid=0#gid=0`;

export const DEFAULT_CORPORATE_SHEET_WEBHOOK_URL =
  "https://script.google.com/macros/s/AKfycbzjfoMMZwiMg-8bMmvBoQJs2fi3nsY6ZMeZZzoGPSjykO5CYMPkLOxUh21DdOX_THff/exec";

export const CORPORATE_SHEET_WEBHOOK_URL = (
  import.meta.env.VITE_CORPORATE_SHEET_URL ??
  DEFAULT_CORPORATE_SHEET_WEBHOOK_URL
).trim();

export const INSTAGRAM_URL = (
  import.meta.env.VITE_INSTAGRAM_URL ?? ""
).trim();
