import React from 'react';
import { View, StyleSheet } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import MainScreen from './android/app/src/screens/MainScreen';
import { ArthmaticCalProvider } from './android/app/src/context/ArthmaticeCal';


function App() {
  return (
    <ArthmaticCalProvider>
      <SafeAreaProvider>
        <View style={styles.container}>
          <MainScreen />
        </View>
      </SafeAreaProvider>
    </ArthmaticCalProvider>

  );
}

const styles = StyleSheet.create({
  container: {},
});

export default App;
