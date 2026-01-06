import { useEffect } from 'react';
import { Text, View, StyleSheet } from 'react-native';
import {
  applyOTAIfApplicable,
  multiply,
} from 'react-native-reactnativeotaupdater';

const result = multiply(3, 7);

export default function App() {
  useEffect(() => {
    applyOTAIfApplicable();
  }, []);
  return (
    <View style={styles.container}>
      <Text>Result: {result}</Text>
      <Text>Result: new</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
