import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { LEVELS, OPERATIONS } from './questions';
import { Button } from './ui';

const MODES = [
  { id: 'set', label: '10 questions' },
  { id: 'sprint', label: '60-second sprint' },
];

export default function HomeScreen({ theme, settings, onChange, onStart, best }) {
  const group = (title, key, options, itemStyle) => (
    <View style={styles.group}>
      <Text style={[styles.heading, { color: theme.ink }]}>{title}</Text>
      <View style={styles.row}>
        {options.map((o) => (
          <Button
            key={o.id}
            theme={theme}
            label={o.symbol ? `${o.symbol}  ${o.label}` : o.label}
            accessibilityLabel={o.label}
            filled={settings[key] === o.id}
            onPress={() => onChange({ ...settings, [key]: o.id })}
            style={[itemStyle, styles.option]}
            textStyle={styles.optionText}
          />
        ))}
      </View>
    </View>
  );

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={[styles.title, { color: theme.ink }]}>Maths Practice</Text>
      <Text style={[styles.sub, { color: theme.muted }]}>Pick a topic and start. No account needed.</Text>
      {group('Topic', 'operation', OPERATIONS, styles.half)}
      {group('Level', 'level', LEVELS, styles.third)}
      {group('Mode', 'mode', MODES, styles.half)}
      <Text style={[styles.best, { color: theme.muted }]}>
        {best === undefined ? 'No best score for this choice yet.' : `Your best: ${best} correct`}
      </Text>
      <Button theme={theme} filled label="Start practice" onPress={onStart} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingBottom: 32 },
  title: { fontSize: 36, fontWeight: '900' },
  sub: { fontSize: 16, marginTop: 4 },
  group: { marginTop: 24 },
  heading: { fontSize: 18, fontWeight: '800', marginBottom: 10 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  half: { flexBasis: '46%', flexGrow: 1 },
  third: { flexBasis: '28%', flexGrow: 1 },
  option: { paddingHorizontal: 6 },
  optionText: { fontSize: 15, textAlign: 'center' },
  best: { fontSize: 15, marginTop: 24, marginBottom: 10 },
});
