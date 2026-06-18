module.exports = {
  presets: [
    'module:metro-react-native-babel-preset',
    // Vega Module Resolver Preset (VMRP). At bundle time it swaps a bare upstream
    // import (`react-native-svg`, INCLUDING the transitive import inside
    // @fortawesome/react-native-fontawesome) for its Vega-ported native
    // equivalent `@amazon-devices/react-native-svg`. Without it, the bundle ships
    // upstream react-native-svg whose native components (RNSVGPath, RNSVGCircle,
    // ...) aren't registered on Vega. Requires BOTH the upstream package AND the
    // @amazon-devices/* port at matching versions (see package.json); it logs
    // "Mapped react-native-svg to @amazon-devices/react-native-svg@<ver>".
    'module:@amazon-devices/kepler-module-resolver-preset',
  ],
  // Vega's Metro (0.76.9) babel preset predates class-private-fields/methods and
  // `export * as ns`. Enable the transforms explicitly so modern libraries bundle.
  plugins: [
    '@babel/plugin-transform-class-properties',
    '@babel/plugin-transform-private-methods',
    '@babel/plugin-transform-private-property-in-object',
    '@babel/plugin-transform-export-namespace-from',
  ],
};
