module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // Using array format with unique names to avoid duplicate plugin error
      ['react-native-worklets/plugin', {}, 'worklets-plugin'],
      ['react-native-reanimated/plugin', {}, 'reanimated-plugin'],
    ],
  };
};
