import React from 'react';
import { StyleSheet, View, Text } from 'react-native';
import { FontAwesomeIcon } from '@fortawesome/react-native-fontawesome';
import { faStar as fasStar, faHouse, faCheck } from '@fortawesome/free-solid-svg-icons';
import { faStar as farStar, faHeart } from '@fortawesome/free-regular-svg-icons';
import { faGithub, faReact } from '@fortawesome/free-brands-svg-icons';

/**
 * Minimal FontAwesome demo for Vega (Fire TV). Renders all three FREE icon style
 * packages — solid, regular (outline), and brands — through <FontAwesomeIcon>,
 * which draws into react-native-svg.
 *
 * Two things make it work on Vega (see README):
 *  1. The Vega Module Resolver Preset (VMRP) swaps the upstream `react-native-svg`
 *     import for the native port `@amazon-devices/react-native-svg` at bundle time.
 *  2. It must be a RELEASE build (`--build-type Release`). Vega runs the New RN
 *     Architecture (Fabric); react-native-svg's native components are linked from
 *     System Modules in a Release build. A Debug build skips that and the icons
 *     fail with "RNSVGPath was not found in the UIManager".
 */
export default function App() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>@fortawesome free icons</Text>

      <Text style={styles.label}>Solid</Text>
      <View style={styles.row}>
        <FontAwesomeIcon icon={faCheck} size={44} color="#4ade80" />
        <FontAwesomeIcon icon={faHouse} size={44} color="#60a5fa" />
        <FontAwesomeIcon icon={fasStar} size={44} color="#fbbf24" />
      </View>

      <Text style={styles.label}>Regular</Text>
      <View style={styles.row}>
        <FontAwesomeIcon icon={farStar} size={44} color="#fbbf24" />
        <FontAwesomeIcon icon={faHeart} size={44} color="#f87171" />
      </View>

      <Text style={styles.label}>Brands</Text>
      <View style={styles.row}>
        <FontAwesomeIcon icon={faGithub} size={44} color="#e0e0e0" />
        <FontAwesomeIcon icon={faReact} size={44} color="#61dafb" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    color: '#ffffff',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  label: {
    color: '#94a3b8',
    fontSize: 13,
    marginTop: 12,
    marginBottom: 6,
  },
  row: {
    flexDirection: 'row',
    gap: 24,
  },
});
