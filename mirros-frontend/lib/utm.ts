export interface UtmParams {
  utm_source: string;
  utm_medium: string;
  utm_campaign: string;
  utm_term: string;
  utm_content: string;
}

const UTM_STORAGE_KEY = "miros_utm_params";
const UTM_KEYS: (keyof UtmParams)[] = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
];

const EMPTY_UTM: UtmParams = {
  utm_source: "",
  utm_medium: "",
  utm_campaign: "",
  utm_term: "",
  utm_content: "",
};

function readStored(): UtmParams {
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    if (!raw) return { ...EMPTY_UTM };
    const parsed = JSON.parse(raw) as Partial<UtmParams>;
    return {
      utm_source: typeof parsed.utm_source === "string" ? parsed.utm_source : "",
      utm_medium: typeof parsed.utm_medium === "string" ? parsed.utm_medium : "",
      utm_campaign: typeof parsed.utm_campaign === "string" ? parsed.utm_campaign : "",
      utm_term: typeof parsed.utm_term === "string" ? parsed.utm_term : "",
      utm_content: typeof parsed.utm_content === "string" ? parsed.utm_content : "",
    };
  } catch {
    return { ...EMPTY_UTM };
  }
}

export function captureUtmParams(): UtmParams {
  if (typeof window === "undefined") return { ...EMPTY_UTM };

  const stored = readStored();
  const search = new URLSearchParams(window.location.search);
  let hasNew = false;

  for (const key of UTM_KEYS) {
    const value = search.get(key)?.trim();
    if (value) {
      stored[key] = value;
      hasNew = true;
    }
  }

  if (hasNew) {
    try {
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(stored));
    } catch {
      // Ignore storage restrictions
    }
  }

  return stored;
}

export function getStoredUtmParams(): UtmParams {
  return captureUtmParams();
}

