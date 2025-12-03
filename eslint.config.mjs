import nextLintConfig from "eslint-config-next";

const config = [
  ...nextLintConfig,
  {
    ignores: ["node_modules", ".next", "dist"],
  },
];

export default config;
