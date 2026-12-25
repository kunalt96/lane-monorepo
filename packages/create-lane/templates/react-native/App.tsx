import { StatusBar } from "expo-status-bar";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { themes, type ThemeName } from "@kuntiwar/lane-native";

// The theme this project was created with.
const themeName = "__THEME__" as ThemeName;
const theme = themes[themeName];
const { colors, space, radius } = theme;

const swatches: Array<[label: string, color: string]> = [
  ["primary", colors.primary],
  ["ai", colors.ai],
  ["success", colors.success],
  ["warning", colors.warning],
  ["error", colors.error],
];

export default function App() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <StatusBar style="dark" />
      <Text style={styles.title}>Lane for React Native</Text>
      <Text style={styles.body}>
        Native components are coming. The tokens and themes already work: this screen is built from the “{themeName}” theme
        using plain React Native views.
      </Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Theme colors</Text>
        {swatches.map(([label, color]) => (
          <View key={label} style={styles.row}>
            <View style={[styles.swatch, { backgroundColor: color }]} />
            <Text style={styles.body}>
              {label} {color}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.canvas },
  content: { padding: space[6], paddingTop: space[16], gap: space[4] },
  title: { fontSize: 28, fontWeight: "600", letterSpacing: -0.56, color: colors.onSurface },
  body: { fontSize: 14, lineHeight: 21, color: colors.onSurfaceSecondary },
  card: {
    gap: space[3],
    padding: space[5],
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.card,
  },
  cardTitle: { fontSize: 15, fontWeight: "600", color: colors.onSurface },
  row: { flexDirection: "row", alignItems: "center", gap: space[3] },
  swatch: { width: 24, height: 24, borderRadius: radius.control },
});
