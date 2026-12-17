import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button } from './ui';

export default function ResultScreen({ theme, result, newBest, onAgain, onHome }) {
  const { score, count, missed, seconds } = result;
  const accuracy = count ? Math.round((score / count) * 100) : 0;

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <Text style={[styles.score, { color: theme.red }]}>{score}/{count}</Text>
      <Text style={[styles.line, { color: theme.ink }]}>{accuracy}% correct in {seconds} seconds</Text>
      {newBest && <Text style={[styles.line, { color: theme.green }]}>New best score!</Text>}

      {missed.length > 0 && (
        <View style={styles.review}>
          <Text style={[styles.heading, { color: theme.ink }]}>Corrections</Text>
          {missed.map((m, i) => (
            <View key={i} style={[styles.item, { backgroundColor: theme.card, borderColor: theme.grid }]}>
              <Text style={[styles.sum, { color: theme.ink }]}>{m.text} = {m.answer}</Text>
              <Text style={{ color: theme.red }}>You answered {m.given}</Text>
            </View>
          ))}
        </View>
      )}

      <Button theme={theme} filled label="Practise again" onPress={onAgain} style={styles.gap} />
      <Button theme={theme} label="Change topic" onPress={onHome} style={styles.gap} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 20, paddingTop: 40 },
  score: { fontSize: 76, fontWeight: '900', textAlign: 'center' },
  line: { fontSize: 18, fontWeight: '700', textAlign: 'center', marginTop: 4 },
  review: { marginTop: 24 },
  heading: { fontSize: 20, fontWeight: '800', marginBottom: 10 },
  item: { borderWidth: 1, borderRadius: 10, padding: 12, marginBottom: 8 },
  sum: { fontSize: 20, fontWeight: '700' },
  gap: { marginTop: 14 },
});
