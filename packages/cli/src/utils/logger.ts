import pc from "picocolors"

export const highlighter = {
  info: pc.cyan,
  success: pc.green,
  warn: pc.yellow,
  error: pc.red,
  dim: pc.dim,
  bold: pc.bold,
}

export const logger = {
  info: (...args: unknown[]) => console.log(...args),
  success: (...args: unknown[]) => console.log(pc.green("✔"), ...args),
  warn: (...args: unknown[]) => console.log(pc.yellow("!"), ...args),
  error: (...args: unknown[]) => console.error(pc.red("✖"), ...args),
  break: () => console.log(""),
}

export function handleError(error: unknown): never {
  logger.break()
  if (error instanceof Error) logger.error(error.message)
  else logger.error(String(error))
  process.exit(1)
}
