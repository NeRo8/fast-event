const pluginQuery = require("@tanstack/eslint-plugin-query");
const { defineConfig } = require("eslint/config");
const expoConfig = require("eslint-config-expo/flat");

module.exports = defineConfig([
  ...expoConfig,
  ...pluginQuery.configs["flat/recommended"],
  {
    files: ["**/*.js", "**/*.jsx", "**/*.ts", "**/*.tsx"],
    rules: {
      "import/order": [
        "error",
        {
          groups: [
            "builtin",
            "external",
            "internal",
            "parent",
            "sibling",
            "index",
          ],
          pathGroups: [
            { pattern: "react", group: "external", position: "before" },
            { pattern: "react-native", group: "external", position: "before" },
            { pattern: "@screens/**", group: "internal", position: "before" },
            {
              pattern: "@components/**",
              group: "internal",
              position: "before",
            },
            {
              pattern: "@navigations/**",
              group: "internal",
              position: "before",
            },
            { pattern: "@themes/**", group: "internal", position: "before" },
            { pattern: "@services/**", group: "internal", position: "after" },
            { pattern: "@store/**", group: "internal", position: "after" },
            { pattern: "@utils/**", group: "internal", position: "after" },
            { pattern: "@assets/**", group: "internal", position: "after" },
            { pattern: "@constants/**", group: "internal", position: "after" },
          ],
          pathGroupsExcludedImportTypes: ["builtin"],
          "newlines-between": "always",
          alphabetize: { order: "asc", caseInsensitive: true },
        },
      ],
    },
  },
  { ignores: ["dist/*"] },
]);
