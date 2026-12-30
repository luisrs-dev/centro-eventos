import ts from "typescript-eslint";
export default [
  { ignores: ["dist/**", ".astro/**", ".local/**", "test-results/**"] },
  ...ts.configs.recommended,
];
