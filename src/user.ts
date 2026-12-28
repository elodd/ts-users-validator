export interface User {
  id: number;
  name: string;
  email?: string;
  role: Role;
}

export type Role = "admin" | "editor" | "viewer";

const ROLES: readonly Role[] = ["admin", "editor", "viewer"];

export function isRole(value: unknown): value is Role {
  return typeof value === "string" && (ROLES as readonly string[]).includes(value);
}

export function isUser(value: unknown): value is User {
  if (typeof value !== "object" || value === null) return false;
  const v = value as Record<string, unknown>;
  return (
    typeof v.id === "number" &&
    Number.isInteger(v.id) &&
    typeof v.name === "string" &&
    v.name.trim().length > 0 &&
    (v.email === undefined || typeof v.email === "string") &&
    isRole(v.role)
  );
}

export type ValidationResult =
  | { ok: true; users: User[] }
  | { ok: false; error: string };

export function parseUsers(json: string): ValidationResult {
  let data: unknown;
  try {
    data = JSON.parse(json);
  } catch (e) {
    return { ok: false, error: `Invalid JSON: ${(e as Error).message}` };
  }
  if (!Array.isArray(data)) {
    return { ok: false, error: "Expected a JSON array of users" };
  }
  const invalid = data
    .map((item, index) => ({ item, index }))
    .filter(({ item }) => !isUser(item))
    .map(({ index }) => index);
  if (invalid.length > 0) {
    return { ok: false, error: `Invalid user at index: ${invalid.join(", ")}` };
  }
  return { ok: true, users: data as User[] };
}
