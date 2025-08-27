import './global.css';
import { StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  SafeAreaView
} from 'react-native-safe-area-context';
import { Routes } from './src/routes';
import { vars } from 'nativewind'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Provider as ReduxProvider } from 'react-redux';
import { store } from './src/core/store';
import Tts from 'react-native-tts';
import { useEffect } from 'react';

function App() {
  const qc = new QueryClient();
  return (
    <SafeAreaProvider>
      <ReduxProvider store={store}>
        <QueryClientProvider client={qc}>
          <AppContent />
        </QueryClientProvider>
      </ReduxProvider>
    </SafeAreaProvider>
  );
}

function AppContent() {

  return (
    <>
      <Routes />
    </>
  );
}

export default App;
