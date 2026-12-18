export function formatUuid(bytes: Uint8Array) {
  if (bytes.length !== 16) {
    throw new Error("A UUID requires exactly 16 bytes.");
  }

  const hex = Array.from(bytes, (byte) =>
    byte.toString(16).padStart(2, "0"),
  ).join("");

  return [
    hex.slice(0, 8),
    hex.slice(8, 12),
    hex.slice(12, 16),
    hex.slice(16, 20),
    hex.slice(20),
  ].join("-");
}

export function generateUuidV4WithGetRandomValues(
  cryptoApi: Pick<Crypto, "getRandomValues">,
) {
  const bytes = cryptoApi.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  return formatUuid(bytes);
}

export function generateUuidV4(
  cryptoApi: Crypto | undefined | null =
    typeof crypto === "undefined" ? undefined : crypto,
) {
  if (!cryptoApi) {
    throw new Error("Secure browser cryptography is not available.");
  }

  if (typeof cryptoApi.randomUUID === "function") {
    return cryptoApi.randomUUID();
  }

  if (typeof cryptoApi.getRandomValues === "function") {
    return generateUuidV4WithGetRandomValues(cryptoApi);
  }

  throw new Error("Secure browser cryptography is not available.");
}
