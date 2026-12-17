import globals from "globals";
import base from "./base.js";

/** Para apps/api: reglas base + entorno Node. Nest usa clases y decoradores, por eso se permite `any` explícito con aviso. */
export default [
  ...base,
  {
    languageOptions: { globals: { ...globals.node } },
    rules: {
      "@typescript-eslint/consistent-type-imports": "off",
      "@typescript-eslint/no-explicit-any": "warn",
    },
  },
];
