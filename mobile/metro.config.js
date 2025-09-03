// metro.config.js
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

// Keep your existing transformer configuration
config.transformer = {
  ...config.transformer,
  getTransformOptions: async () => ({
    transform: {
      experimentalImportSupport: false,
      inlineRequires: true,
    },
  }),
};

// Add resolver configuration for vector icons and assets
config.resolver = {
  ...config.resolver,
  alias: {
    '@react-native-vector-icons/material-design-icons': '@expo/vector-icons/MaterialIcons',
    '@react-native-vector-icons/material-community-icons': '@expo/vector-icons/MaterialCommunityIcons',
  },
  assetExts: [
    ...config.resolver.assetExts,
    'png',
    'jpg',
    'jpeg',
    'gif',
    'webp',
    'svg',
  ],
};

module.exports = config;