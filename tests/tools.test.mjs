import assert from "node:assert/strict";
import test from "node:test";
import { formatJson } from "../src/lib/tools/json.ts";
import {
  encodeUtf8Base64,
  decodeUtf8Base64,
} from "../src/lib/tools/base64.ts";
import {
  formatUuid,
  generateUuidV4,
  generateUuidV4WithGetRandomValues,
} from "../src/lib/tools/uuid.ts";
import { copyTextToClipboard } from "../src/lib/tools/clipboard.ts";

test("JSON formatter validates empty, nested, Unicode, and invalid input", () => {
  assert.equal(formatJson("").ok, false);

  const nested = formatJson(
    '{"name":"Åwa","items":[1,true,null,{"nested":"你好"}]}',
  );
  assert.equal(nested.ok, true);
  assert.match(nested.formatted, /\n  "name": "Åwa"/);
  assert.match(nested.formatted, /"你好"/);

  const invalid = formatJson('{"name":}');
  assert.equal(invalid.ok, false);
  assert.equal(typeof invalid.message, "string");
  assert.equal(typeof invalid.position, "number");
});

test("JSON formatting does not mutate the original input", () => {
  const input = '{"b":[2,3],"a":true}';
  const result = formatJson(input);
  assert.equal(result.ok, true);
  assert.equal(input, '{"b":[2,3],"a":true}');
  assert.match(result.formatted, /\n  "b": \[/);
});

test("Base64 supports UTF-8 text and clear invalid-input errors", () => {
  const encoded = encodeUtf8Base64("Hello, 世界 👋");
  assert.equal(encoded.ok, true);
  assert.equal(decodeUtf8Base64(encoded.value).value, "Hello, 世界 👋");

  assert.equal(decodeUtf8Base64("").ok, false);
  assert.equal(decodeUtf8Base64("%%%").ok, false);
  assert.equal(decodeUtf8Base64("A").ok, false);
  assert.equal(decodeUtf8Base64("W10=").value, "[]");
});

test("UUID formatter and randomUUID use standards-compliant v4 values", () => {
  const generated = generateUuidV4({
    randomUUID: () => "123e4567-e89b-42d3-a456-426614174000",
  });
  assert.equal(generated, "123e4567-e89b-42d3-a456-426614174000");

  const invalidMock = new Uint8Array(15);
  assert.throws(() => formatUuid(invalidMock), /16 bytes/);
});

test("UUID getRandomValues fallback sets version and variant bits", () => {
  const cryptoApi = {
    getRandomValues(bytes) {
      bytes.fill(0);
      return bytes;
    },
  };

  const uuid = generateUuidV4WithGetRandomValues(cryptoApi);
  assert.equal(uuid, "00000000-0000-4000-8000-000000000000");
});

test("UUID generation requires secure browser cryptography", () => {
  assert.throws(
    () => generateUuidV4(null),
    /Secure browser cryptography/,
  );
});

test("clipboard helper reports missing text and API failures", async () => {
  await assert.rejects(
    () => copyTextToClipboard("", undefined),
    /no text to copy/,
  );
  await assert.rejects(
    () => copyTextToClipboard("value", undefined),
    /Clipboard access/,
  );

  let copied = "";
  await copyTextToClipboard("value", {
    writeText: async (text) => {
      copied = text;
    },
  });
  assert.equal(copied, "value");
});
