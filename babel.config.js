module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
    plugins: [
      [
        "module-resolver",
        {
          root: ["."],
          alias: {
            "@assets": "./src/assets",
            "@navigations": "./src/navigations",
            "@components": "./src/components",
            "@screens": "./src/screens",
            "@constants": "./src/constants",
            "@services": "./src/services",
            "@store": "./src/store",
            "@utils": "./src/utils",
          },
        },
      ],
      ["react-native-worklets/plugin"],
    ],
  };
};
