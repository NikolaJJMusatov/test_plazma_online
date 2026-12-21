/** @type {import("stylelint").Config} */
const config = {
  extends: ["stylelint-config-standard-scss", "stylelint-config-css-modules"],
  ignoreFiles: [".next/**", "node_modules/**", "out/**", "build/**"],
  rules: {
    "selector-class-pattern": [
      "^[a-z][a-zA-Z0-9]*$",
      {
        message: "Expected class selector to be camelCase",
      },
    ],
  },
};

export default config;
