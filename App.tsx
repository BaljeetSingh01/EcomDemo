/**
 * EcomDemo – AuthStack when not signed in, MainStack when signed in. Uses Firebase Auth.
 * @format
 */

import React, { useEffect, useState } from 'react';
import { LogBox, StatusBar, useColorScheme } from 'react-native';
import { Provider } from 'react-redux';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import auth from '@react-native-firebase/auth';
import { store } from './src/store';
import { AuthStack, MainStack } from './src/navigation';

LogBox.ignoreAllLogs(true);

function App() {
  const [user, setUser] = useState(auth().currentUser);
  const [initializing, setInitializing] = useState(true);
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    const subscriber = auth().onAuthStateChanged((u) => {
      setUser(u);
      setInitializing(false);
    });
    return subscriber;
  }, []);

  if (initializing) return null;

  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <NavigationContainer>
          <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
          {user ? <MainStack /> : <AuthStack />}
        </NavigationContainer>
      </SafeAreaProvider>
    </Provider>
  );
}

export default App;
