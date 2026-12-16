import { describe, it, expect } from "vitest";
import { validarRun, validarCorreoDuoc } from "./validaciones";

describe("Pruebas Unitarias - Validaciones de Formulario", () => {
  it("1. Debe validar un RUN chileno correcto sin puntos ni guión", () => {
    expect(validarRun("19011022K")).toBe(true);
  });
  it("2. Debe rechazar un RUN con caracteres inválidos o longitud incorrecta", () => {
    expect(validarRun("123")).toBe(false);
  });
  it("3. Debe aceptar correos institucionales y corporativos válidos", () => {
    expect(validarCorreoDuoc("alumno@duoc.cl")).toBe(true);
    expect(validarCorreoDuoc("admin@losmaestros.cl")).toBe(true);
  });
  it("4. Debe aceptar correos comerciales estándar", () => {
    expect(validarCorreoDuoc("usuario@gmail.com")).toBe(true);
    expect(validarCorreoDuoc("contacto@constructora.cl")).toBe(true);
  });
  it("5. Debe rechazar un correo con formato inválido", () => {
    expect(validarCorreoDuoc("correo-sin-arroba.cl")).toBe(false);
  });
});
