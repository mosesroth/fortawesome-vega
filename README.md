# FontAwesome on Vega (Fire TV)

A minimal, working [Vega](https://developer.amazon.com/docs/vega/overview.html) app
that renders [FontAwesome](https://github.com/FortAwesome/react-native-fontawesome)
icons on a Fire TV device. It documents the two non-obvious things required to make
SVG-based icon libraries render on Vega: the **Vega Module Resolver Preset (VMRP)**
and a **Release build**.

![FontAwesome solid, regular, and brands icons rendering on a physical Fire TV stick](docs/screenshot.png)

*Verified on a physical Fire TV stick: solid (check / house / star), regular
(outline star / heart), and brands (GitHub / React) icons all rendering.*

## Libraries verified

All of these render together as one chain — each was confirmed working on Vega:

| Package | Role |
|---|---|
| `@fortawesome/free-solid-svg-icons` | solid icon data |
| `@fortawesome/free-regular-svg-icons` | regular / outline icon data |
| `@fortawesome/free-brands-svg-icons` | brand-logo icon data |
| `@fortawesome/react-native-fontawesome` | the `<FontAwesomeIcon>` component |
| `@fortawesome/fontawesome-svg-core` | core engine (icon → SVG tree) |
| `react-native-svg` | the native SVG renderer |

The icon-data packages render nothing on their own — they're drawn by
`<FontAwesomeIcon>`, which renders into `react-native-svg`.

## The problem this solves

Add FontAwesome to a Vega app the "normal" way and the icons don't render. You get,
in a Debug build, a redbox:

```
requireNativeComponent: "RNSVGPath" was not found in the UIManager.
```

and a stream of:

```
Native Component 'RNSVGCircle' that calls codegenNativeComponent was not code generated at build time.
```

Two separate things cause this, and you need both fixes.

## Fix 1 — VMRP maps react-native-svg to the Vega native port

`react-native-svg` is native, so Vega ships a **ported** package,
`@amazon-devices/react-native-svg`. The **Vega Module Resolver Preset (VMRP)**
swaps the upstream import for the port **at bundle time** — including the
*transitive* `react-native-svg` import inside `@fortawesome/react-native-fontawesome`.

1. **`babel.config.js`** — add the preset:
   ```js
   presets: [
     'module:metro-react-native-babel-preset',
     'module:@amazon-devices/kepler-module-resolver-preset',
   ]
   ```

2. **`package.json`** — install **both** the upstream package **and** the port,
   plus the resolver, with **matching versions** (VMRP only maps when versions are
   equivalent — the `2.0.x` port targets upstream `13.14.0`):
   ```jsonc
   "dependencies": {
     "react-native-svg": "13.14.0",
     "@amazon-devices/react-native-svg": "~2.0.1"
   },
   "devDependencies": {
     "@amazon-devices/kepler-module-resolver-preset": "~0.1.15",
     "babel-plugin-module-resolver": "^5.0.0"
   }
   ```

The build logs the swap:
```
[kepler-module-resolver] Mapped react-native-svg to @amazon-devices/react-native-svg@13.14.0.
```

## Fix 2 — build in Release, not Debug

This is the subtle one. Vega runs React Native's **New Architecture (Fabric)**, and
`react-native-svg`'s native components are linked from **System Modules**. That
linking happens in a **Release** build but is skipped in Debug (the Debug build logs
`JS system bundle functionality unsupported for "Debug" build types`). So in Debug
the SVG components never register and you get the `RNSVGPath was not found` redbox —
even with VMRP correctly mapping the JS.

Build with:
```bash
npx react-native build-vega --build-type Release
```

In the Release build you'll see the native modules being linked:
```
Getting Dependencies from System Modules: .../@amazon-devices/react-native-svg/SystemModules/amzn__react-native-svg-2.modules.txt
```

## Build & run

Requires the Vega SDK toolchain (`vega` on your PATH) and a Fire TV device or emulator.

```bash
npm install
npx react-native build-vega --build-type Release
# install the aarch64 build on a device (serial from `vega device list`):
vega device install-app --device <SERIAL> --buildType Release \
  --packagePath build/aarch64-release/fortawesome-vega_aarch64.vpkg
vega device launch-app --device <SERIAL> --appName com.example.fortawesome.main
```

## References

- [Supported libraries on Vega](https://developer.amazon.com/docs/vega-api/0.22/supported-libraries.html)
- [react-native-svg on Vega](https://developer.amazon.com/docs/vega-api/0.22/react-native-svg.html)
- [Vega Module Resolver Preset](https://developer.amazon.com/docs/vega-api/0.22/vega-module-resolver-preset.html)
