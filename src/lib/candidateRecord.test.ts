import { describe, expect, it } from "vitest";
import { toCandidateRow } from "./candidateRecord";

describe("toCandidateRow", () => {
  it("convierte las claves del formulario en códigos del catálogo", () => {
    const row = toCandidateRow({
      firstName: " Ana ",
      lastName: "Pérez",
      email: "Ana@Ejemplo.com ",
      phone: "+58 412 000 0000",
      country: "",
      region: "join.region.otherVe",
      disciplines: ["join.disc.hse", "join.disc.projectMgmt"],
      otherDiscipline: "",
      experienceLevel: "join.exp.20+",
      availability: "join.avail.30",
      qualifications: ["join.qual.pdvsa"],
      summary: "",
    });
    expect(row).toMatchObject({
      first_name: "Ana",
      email: "ana@ejemplo.com",
      country: null,
      region: "otherVe",
      disciplines: ["hse", "projectMgmt"],
      experience_level: "20+",
      availability: "30",
      qualifications: ["pdvsa"],
      summary: null,
      source: "web",
      status: "nuevo",
      notes: null,
    });
  });
});
