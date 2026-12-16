import { afterEach, describe, expect, it, vi } from "vitest";
import { rememberAccounts, rememberedAccounts, validateRememberedAccounts } from "../src/lib/remembered-accounts";

describe("remembered account preference", () => {
  afterEach(() => vi.unstubAllGlobals());
  it("persists a selection and explicitly clears it for All accounts", () => {
    const values = new Map<string, string>();
    vi.stubGlobal("window", { localStorage: {
      setItem: (key: string, value: string) => values.set(key, value),
      getItem: (key: string) => values.get(key) ?? null,
      removeItem: (key: string) => values.delete(key),
    }});
    expect(rememberedAccounts()).toBeNull();
    rememberAccounts("account-2");
    expect(rememberedAccounts()).toBe("account-2");
    rememberAccounts(null);
    expect(rememberedAccounts()).toBeNull();
  });
  it("validates current and multiple accounts; rejects missing or archived ones", () => {
    const accounts = [{id:"a", archivedAt:null}, {id:"b", archivedAt:null}, {id:"c", archivedAt:"2026-01-01"}];
    expect(validateRememberedAccounts("a", accounts)).toBe("a");
    expect(validateRememberedAccounts("a,b", accounts)).toBe("a,b");
    expect(validateRememberedAccounts("a,c", accounts)).toBeNull();
    expect(validateRememberedAccounts("missing", accounts)).toBeNull();
    expect(validateRememberedAccounts("", accounts)).toBeNull();
  });
  it("tolerates inaccessible storage", () => {
    vi.stubGlobal("window", { get localStorage() { throw new Error("blocked"); }});
    expect(() => rememberAccounts("a")).not.toThrow();
    expect(rememberedAccounts()).toBeNull();
  });
});
