// Small helpers shared by the reference-style lesson files, so each file holds lesson content and not plumbing.
/** Join lines into a program with a trailing newline. */
export const prog = (...lines: string[]): string => `${lines.join("\n")}\n`;
/** A two-column "Key terms" table: [term, meaning] rows. */
export const terms = (rows: string[][]) => ({ table: { headers: ["Term", "Meaning"], rows } });
