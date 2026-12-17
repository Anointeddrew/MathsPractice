import { useColorScheme } from 'react-native';

// Squared exercise book by day, chalkboard by night
const light = {
  paper: '#F7FAFF', grid: '#D8E4F5', card: '#FFFFFF', ink: '#17336B',
  muted: '#53688F', onInk: '#FFFFFF', red: '#C92A3B', green: '#1D7A4C',
};
const dark = {
  paper: '#183A32', grid: '#23493F', card: '#20463C', ink: '#F1F5E9',
  muted: '#B4C8BC', onInk: '#183A32', red: '#FF9C9C', green: '#A5E887',
};

export function useTheme() {
  return useColorScheme() === 'dark' ? dark : light;
}
