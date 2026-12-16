// Per-browser preference; explicit URL filters remain authoritative.
const KEY = "beautiful-trade-journal-last-accounts-v1";

export function rememberAccounts(value: string | undefined | null) {
  try {
    if (value) window.localStorage.setItem(KEY, value);
    else window.localStorage.removeItem(KEY);
  } catch {
    // Filtering remains usable when browser storage is unavailable.
  }
}

export function rememberedAccounts(): string | null {
  try {
    return window.localStorage.getItem(KEY) || null;
  } catch {
    return null;
  }
}

export function validateRememberedAccounts(
  saved: string,
  accounts: ReadonlyArray<{ id: string; archivedAt: string | null }>,
): string | null {
  const ids = saved.split(",").filter(Boolean);
  return ids.length > 0 &&
    ids.every((id) => accounts.some((account) => account.id === id && !account.archivedAt))
    ? ids.join(",")
    : null;
}
