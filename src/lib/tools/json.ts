export type JsonFormatResult =
  | { ok: true; formatted: string }
  | { ok: false; message: string; position?: number; line?: number; column?: number };

export function getJsonErrorPosition(message: string, input: string) {
  const positionMatch =
    message.match(/position\s+(\d+)/i) ??
    message.match(/at\s+position\s+(\d+)/i);
  if (positionMatch) {
    return Number(positionMatch[1]);
  }

  const lineColumnMatch = message.match(/line\s+(\d+)\s+column\s+(\d+)/i);
  if (lineColumnMatch) {
    const line = Number(lineColumnMatch[1]);
    const column = Number(lineColumnMatch[2]);
    const lines = input.split("\n");
    let position = 0;
    for (let index = 0; index < line - 1 && index < lines.length; index += 1) {
      position += lines[index].length + 1;
    }
    return position + Math.max(column - 1, 0);
  }

  if (/unexpected end/i.test(message)) {
    return input.length;
  }

  const unexpectedTokenMatch = message.match(/Unexpected token [`'"]?([^`'"\\s])/i);
  if (unexpectedTokenMatch) {
    const token = unexpectedTokenMatch[1];
    const position = input.lastIndexOf(token);
    if (position >= 0) {
      return position;
    }
  }

  return undefined;
}

export function formatJson(input: string, indent = 2): JsonFormatResult {
  if (!input.trim()) {
    return {
      ok: false,
      message: "Enter JSON to format or validate.",
    };
  }

  try {
    const parsed: unknown = JSON.parse(input);
    return {
      ok: true,
      formatted: JSON.stringify(parsed, null, indent),
    };
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "The JSON could not be parsed.";
    const position = getJsonErrorPosition(message, input);
    let line: number | undefined;
    let column: number | undefined;

    if (position !== undefined) {
      const beforeError = input.slice(0, position);
      line = beforeError.split("\n").length;
      column = position - beforeError.lastIndexOf("\n");
    }

    return {
      ok: false,
      message,
      position,
      line,
      column,
    };
  }
}
