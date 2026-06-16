export interface NameVariants {
  raw: string;
  kebab: string;
  camel: string;
  pascal: string;
  title: string;
}

export function createNameVariants(raw: string): NameVariants {
  const words = raw
    .trim()
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .split(/[^a-zA-Z0-9]+/)
    .filter(Boolean)
    .map((word) => word.toLowerCase());

  if (words.length === 0) {
    throw new Error("Name must contain at least one alphanumeric character.");
  }

  const pascal = words.map(capitalize).join("");
  const camel = `${words[0]}${words.slice(1).map(capitalize).join("")}`;

  return {
    raw,
    kebab: words.join("-"),
    camel,
    pascal,
    title: words.map(capitalize).join(" ")
  };
}

function capitalize(value: string): string {
  return `${value[0]?.toUpperCase() ?? ""}${value.slice(1)}`;
}
