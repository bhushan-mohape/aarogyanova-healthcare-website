type ClassValue = string | number | null | false | undefined | ClassValue[];

function flatten(input: ClassValue, out: string[]) {
  if (!input) return;
  if (Array.isArray(input)) {
    input.forEach((i) => flatten(i, out));
    return;
  }
  out.push(String(input));
}

/** Lightweight classnames combiner — joins truthy class fragments with a space. */
export function cn(...inputs: ClassValue[]): string {
  const out: string[] = [];
  inputs.forEach((i) => flatten(i, out));
  return out.join(" ");
}
