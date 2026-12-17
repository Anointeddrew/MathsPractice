import { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

const CELL = 28;

export function GridPaper({ color }) {
  const [size, setSize] = useState({ width: 0, height: 0 });
  return (
    <View
      pointerEvents="none"
      style={StyleSheet.absoluteFill}
      onLayout={(e) => setSize(e.nativeEvent.layout)}
    >
      {Array.from({ length: Math.ceil(size.height / CELL) }, (_, i) => (
        <View key={`h${i}`} style={{ position: 'absolute', top: i * CELL, left: 0, right: 0, height: 1, backgroundColor: color }} />
      ))}
      {Array.from({ length: Math.ceil(size.width / CELL) }, (_, i) => (
        <View key={`v${i}`} style={{ position: 'absolute', left: i * CELL, top: 0, bottom: 0, width: 1, backgroundColor: color }} />
      ))}
    </View>
  );
}

export function Button({ label, onPress, theme, filled, disabled, style, textStyle, accessibilityLabel }) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || label}
      accessibilityState={{ disabled: !!disabled, selected: !!filled }}
      style={({ pressed }) => [
        styles.button,
        { borderColor: theme.ink, backgroundColor: filled ? theme.ink : theme.card, opacity: disabled ? 0.4 : pressed ? 0.7 : 1 },
        style,
      ]}
    >
      <Text style={[styles.label, { color: filled ? theme.onInk : theme.ink }, textStyle]}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: { borderWidth: 2, borderRadius: 10, minHeight: 50, paddingHorizontal: 14, alignItems: 'center', justifyContent: 'center' },
  label: { fontSize: 17, fontWeight: '700' },
});
