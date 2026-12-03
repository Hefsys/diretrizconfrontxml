import { describe, it, expect } from "vitest";
import { valorXmlComparavel } from "@/lib/confronto-engine";
const xml: any = { vNF: 1282.56, vIPI: 154.27, vPIS: 0, vCOFINS: 0 };
describe("IPI", () => {
  it("planilha sem IPI bate com vNF - IPI", () => expect(valorXmlComparavel(xml, 1128.29)).toBe(1128.29));
  it("valor que não bate continua vNF", () => expect(valorXmlComparavel(xml, 1000)).toBe(1282.56));
});
