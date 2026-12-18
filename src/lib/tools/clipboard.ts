export async function copyTextToClipboard(
  text: string,
  clipboardApi: Pick<Clipboard, "writeText"> | undefined =
    typeof navigator === "undefined" ? undefined : navigator.clipboard,
) {
  if (!text) {
    throw new Error("There is no text to copy.");
  }
  if (!clipboardApi?.writeText) {
    throw new Error("Clipboard access is not available.");
  }

  await clipboardApi.writeText(text);
}
