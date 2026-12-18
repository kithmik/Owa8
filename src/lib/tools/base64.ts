export type Base64Result =
  | { ok: true; value: string }
  | { ok: false; message: string };

export function encodeUtf8Base64(text: string): Base64Result {
  try {
    const bytes = new TextEncoder().encode(text);
    let binary = "";
    const chunkSize = 0x8000;
    for (let index = 0; index < bytes.length; index += chunkSize) {
      binary += String.fromCharCode(...bytes.subarray(index, index + chunkSize));
    }
    return { ok: true, value: btoa(binary) };
  } catch {
    return {
      ok: false,
      message: "The text could not be encoded as UTF-8.",
    };
  }
}

export function decodeUtf8Base64(input: string): Base64Result {
  const compact = input.replace(/\s/g, "");
  if (!compact) {
    return { ok: false, message: "Enter Base64 text to decode." };
  }

  if (!/^[A-Za-z0-9+/]*={0,2}$/.test(compact)) {
    return {
      ok: false,
      message: "Invalid Base64: use only letters, numbers, +, /, and optional padding.",
    };
  }

  if (compact.includes("=")) {
    const firstPadding = compact.indexOf("=");
    if (firstPadding < compact.length - 2 || compact.slice(firstPadding).length > 2) {
      return { ok: false, message: "Invalid Base64 padding." };
    }
  }

  const padded =
    compact.replace(/=+$/, "") +
    "=".repeat((4 - (compact.replace(/=+$/, "").length % 4)) % 4);

  if (padded.length % 4 !== 0) {
    return { ok: false, message: "Invalid Base64 length." };
  }

  try {
    const binary = atob(padded);
    const bytes = Uint8Array.from(binary, (character) =>
      character.charCodeAt(0),
    );
    const text = new TextDecoder("utf-8", { fatal: true }).decode(bytes);
    return { ok: true, value: text };
  } catch {
    return {
      ok: false,
      message: "Invalid Base64 or the decoded bytes are not valid UTF-8.",
    };
  }
}
