/** A small TSX / shell / CSS highlighter: enough for docs code blocks, no dependencies. */
export type TokenKind = "plain" | "keyword" | "string" | "comment" | "tag" | "number" | "attr"

export interface Token {
  text: string
  kind: TokenKind
}

const KEYWORDS = new Set([
  "import", "from", "export", "default", "function", "return", "const", "let", "type",
  "interface", "as", "extends", "true", "false", "undefined", "null", "if", "else", "new",
  "typeof", "await", "async",
])

export function highlight(code: string): Token[] {
  const out: Token[] = []
  const push = (text: string, kind: TokenKind) => {
    const last = out[out.length - 1]
    if (last && last.kind === kind) last.text += text
    else out.push({ text, kind })
  }
  let i = 0
  while (i < code.length) {
    const c = code[i]!
    const rest = code.slice(i)
    let m: RegExpMatchArray | null
    if (rest.startsWith("//") || (c === "#" && (i === 0 || code[i - 1] === "\n"))) {
      const end = code.indexOf("\n", i)
      const stop = end < 0 ? code.length : end
      push(code.slice(i, stop), "comment")
      i = stop
    } else if (rest.startsWith("/*")) {
      const end = code.indexOf("*/", i + 2)
      const stop = end < 0 ? code.length : end + 2
      push(code.slice(i, stop), "comment")
      i = stop
    } else if (c === '"' || c === "'" || c === "`") {
      let j = i + 1
      while (j < code.length && code[j] !== c) j += code[j] === "\\" ? 2 : 1
      push(code.slice(i, j + 1), "string")
      i = j + 1
    } else if ((m = rest.match(/^<\/?[A-Za-z][\w.]*/))) {
      push(m[0], "tag")
      i += m[0].length
    } else if ((m = rest.match(/^[A-Za-z_$][\w$-]*(?==)/))) {
      push(m[0], "attr")
      i += m[0].length
    } else if ((m = rest.match(/^[A-Za-z_$][\w$]*/))) {
      push(m[0], KEYWORDS.has(m[0]) ? "keyword" : "plain")
      i += m[0].length
    } else if ((m = rest.match(/^\d+(\.\d+)?/))) {
      push(m[0], "number")
      i += m[0].length
    } else {
      push(c, "plain")
      i++
    }
  }
  return out
}
