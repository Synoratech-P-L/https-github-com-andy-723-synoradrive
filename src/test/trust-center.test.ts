import { describe, expect, it } from "vitest";
import {
  TRUST_COMPLIANCE,
  TRUST_CONTROL_GROUPS,
  TRUST_SUBPROCESSORS,
  trustSummary,
} from "@/lib/trust-center";

describe("Trust Centre data", () => {
  it("never shows SOC 2 or ISO 27001 as achieved before an audit", () => {
    for (const name of ["SOC 2", "ISO/IEC 27001:2022"]) {
      const item = TRUST_COMPLIANCE.find((c) => c.name === name);
      expect(item?.status).not.toBe("in-place");
    }
    const text = JSON.stringify([TRUST_COMPLIANCE, TRUST_CONTROL_GROUPS]);
    expect(text).not.toMatch(/\b(certified|compliant)\b/i);
  });

  it("summary counts add up", () => {
    const s = trustSummary();
    expect(s.inPlace + s.inProgress + s.planned).toBe(s.total);
    expect(s.total).toBe(TRUST_CONTROL_GROUPS.reduce((n, g) => n + g.controls.length, 0));
  });

  it("lists AWS as the platform host and has no duplicate entries", () => {
    expect(TRUST_SUBPROCESSORS[0]?.name).toBe("Amazon Web Services");
    const names = TRUST_SUBPROCESSORS.map((s) => s.name);
    expect(new Set(names).size).toBe(names.length);
    const controls = TRUST_CONTROL_GROUPS.flatMap((g) => g.controls.map((c) => c.name));
    expect(new Set(controls).size).toBe(controls.length);
  });
});
