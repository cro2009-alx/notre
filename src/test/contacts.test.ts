import { describe, expect, it } from "vitest";
import { CONTACTS, phoneLabel, phoneLink } from "@/lib/contacts";

describe("School's supplied contact directory", () => {
  const expected = [
    ["Secrétariat", "0196204695"],
    ["Maternelle", "0166529122"],
    ["Primaire A", "0196710211"],
    ["Primaire B", "0196750982"],
    ["Comptabilité", "0196779545"],
    ["Secondaire", "0197873801"],
    ["Censeur", "0197768023"],
    ["Surveillance", "0162855723"],
    ["Fondateur", "0197724743"],
  ];
  for (const [name, phone] of expected) {
    it(`associates ${name} with the supplied number`, () => {
      expect(CONTACTS.find((c) => c.name === name)?.phone).toBe(phone);
    });
  }
  it("retains the Benin 01 prefix in dial links", () => {
    expect(phoneLink("0196204695")).toBe("tel:+2290196204695");
    expect(phoneLabel("0196204695")).toBe("(+229) 01 96 20 46 95");
  });
});