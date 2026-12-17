import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'maths-practice:best';

export async function loadBest() {
  try {
    return JSON.parse(await AsyncStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

export async function saveBest(best) {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(best));
  } catch {
    // Scores are optional: keep practising if the device can't save
  }
}
