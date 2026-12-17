import { useCallback, useEffect, useState } from 'react';
import { BackHandler, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import HomeScreen from './src/HomeScreen';
import QuizScreen from './src/QuizScreen';
import ResultScreen from './src/ResultScreen';
import { loadBest, saveBest } from './src/storage';
import { useTheme } from './src/theme';
import { GridPaper } from './src/ui';

export default function App() {
  const theme = useTheme();
  const [screen, setScreen] = useState('home');
  const [settings, setSettings] = useState({ operation: 'add', level: 'easy', mode: 'set' });
  const [best, setBest] = useState({});
  const [result, setResult] = useState(null);
  const [newBest, setNewBest] = useState(false);
  const key = `${settings.operation}-${settings.level}-${settings.mode}`;

  useEffect(() => {
    loadBest().then(setBest);
  }, []);

  // Android back button returns to the home screen
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (screen === 'home') return false;
      setScreen('home');
      return true;
    });
    return () => sub.remove();
  }, [screen]);

  const finish = useCallback(
    (r) => {
      const improved = r.score > 0 && r.score > (best[key] ?? 0);
      if (improved) {
        const updated = { ...best, [key]: r.score };
        setBest(updated);
        saveBest(updated);
      }
      setNewBest(improved);
      setResult(r);
      setScreen('result');
    },
    [best, key]
  );

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[styles.app, { backgroundColor: theme.paper }]}>
        <GridPaper color={theme.grid} />
        <StatusBar style="auto" />
        {screen === 'home' && (
          <HomeScreen theme={theme} settings={settings} onChange={setSettings} best={best[key]} onStart={() => setScreen('quiz')} />
        )}
        {screen === 'quiz' && (
          <QuizScreen theme={theme} settings={settings} onFinish={finish} onQuit={() => setScreen('home')} />
        )}
        {screen === 'result' && (
          <ResultScreen theme={theme} result={result} newBest={newBest} onAgain={() => setScreen('quiz')} onHome={() => setScreen('home')} />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({ app: { flex: 1 } });
