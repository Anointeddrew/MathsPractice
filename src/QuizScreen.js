import { useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { makeQuestion } from './questions';
import { Button } from './ui';

const SET_SIZE = 10;
const SPRINT_MS = 60000;
const KEYS = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0', 'Check'];

export default function QuizScreen({ theme, settings, onFinish, onQuit }) {
  const { operation, level, mode } = settings;
  const sprint = mode === 'sprint';

  const [question, setQuestion] = useState(() => makeQuestion(operation, level));
  const [input, setInput] = useState('');
  const [feedback, setFeedback] = useState(null); // null | 'right' | 'wrong'
  const [score, setScore] = useState(0);
  const [count, setCount] = useState(0);
  const [elapsed, setElapsed] = useState(0);
  const missed = useRef([]);
  const startedAt = useRef(Date.now());
  const done = useRef(false);
  const totals = useRef({ score: 0, count: 0 });

  const finish = useCallback(() => {
    if (done.current) return;
    done.current = true;
    const ms = Date.now() - startedAt.current;
    onFinish({
      ...totals.current,
      missed: missed.current,
      seconds: Math.round((sprint ? Math.min(ms, SPRINT_MS) : ms) / 1000),
    });
  }, [onFinish, sprint]);

  useEffect(() => {
    const timer = setInterval(() => {
      const ms = Date.now() - startedAt.current;
      setElapsed(ms);
      if (sprint && ms >= SPRINT_MS) finish();
    }, 250);
    return () => clearInterval(timer);
  }, [sprint, finish]);

  const next = useCallback(() => {
    if (!sprint && totals.current.count >= SET_SIZE) return finish();
    setQuestion((q) => makeQuestion(operation, level, q.text));
    setInput('');
    setFeedback(null);
  }, [sprint, finish, operation, level]);

  // Move on automatically; in a 10-question set, wrong answers wait for a tap
  useEffect(() => {
    if (!feedback || (feedback === 'wrong' && !sprint)) return;
    const t = setTimeout(next, feedback === 'right' ? 600 : 1400);
    return () => clearTimeout(t);
  }, [feedback, sprint, next]);

  const press = (key) => {
    if (feedback) return;
    if (key === '⌫') return setInput((v) => v.slice(0, -1));
    if (key !== 'Check') return setInput((v) => (v.length < 6 ? v + key : v));
    if (!input) return;
    const right = Number(input) === question.answer;
    totals.current.count += 1;
    if (right) totals.current.score += 1;
    else missed.current.push({ ...question, given: input });
    setCount(totals.current.count);
    setScore(totals.current.score);
    setFeedback(right ? 'right' : 'wrong');
  };

  const clock = sprint
    ? `${Math.max(0, Math.ceil((SPRINT_MS - elapsed) / 1000))}s left`
    : `${Math.floor(elapsed / 1000)}s`;
  const progress = sprint ? clock : `Question ${Math.min(count + (feedback ? 0 : 1), SET_SIZE)} of ${SET_SIZE}`;
  const answerColor = feedback === 'right' ? theme.green : feedback === 'wrong' ? theme.red : theme.ink;

  return (
    <View style={styles.screen}>
      <View style={styles.top}>
        <Button theme={theme} label="Quit" onPress={onQuit} />
        <View style={styles.status}>
          <Text style={[styles.statusText, { color: theme.ink }]}>{progress}</Text>
          <Text style={{ color: theme.muted }}>{score} correct{sprint ? '' : `, ${clock}`}</Text>
        </View>
      </View>

      <View style={styles.board} accessibilityLiveRegion="polite">
        <Text style={[styles.question, { color: theme.ink }]} adjustsFontSizeToFit numberOfLines={1}>{question.text}</Text>
        <View style={[styles.answer, { borderColor: answerColor, backgroundColor: theme.card }]}>
          <Text style={[styles.answerText, { color: answerColor }]}>{input || ' '}</Text>
        </View>
        <Text style={[styles.feedback, { color: answerColor }]}>
          {feedback === 'right' ? '✓ Correct' : feedback === 'wrong' ? `✗ The answer is ${question.answer}` : ' '}
        </Text>
      </View>

      {feedback === 'wrong' && !sprint ? (
        <Button theme={theme} filled label={count >= SET_SIZE ? 'See results' : 'Next question'} onPress={next} />
      ) : (
        <View style={styles.pad}>
          {KEYS.map((k) => (
            <Button
              key={k}
              theme={theme}
              label={k}
              accessibilityLabel={k === '⌫' ? 'Delete' : k}
              filled={k === 'Check'}
              disabled={!!feedback}
              onPress={() => press(k)}
              style={styles.key}
              textStyle={k === 'Check' ? undefined : styles.keyText}
            />
          ))}
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16 },
  top: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  status: { alignItems: 'flex-end' },
  statusText: { fontSize: 18, fontWeight: '800' },
  board: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  question: { fontSize: 56, fontWeight: '900', alignSelf: 'stretch', textAlign: 'center' },
  answer: { minWidth: 180, borderWidth: 3, borderRadius: 12, marginTop: 16, paddingHorizontal: 20, paddingVertical: 4, alignItems: 'center' },
  answerText: { fontSize: 40, fontWeight: '800' },
  feedback: { fontSize: 20, fontWeight: '700', marginTop: 12 },
  pad: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10 },
  key: { width: '31.5%', minHeight: 56 },
  keyText: { fontSize: 24 },
});
