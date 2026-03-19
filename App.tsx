/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */

import { SafeAreaProvider } from 'react-native-safe-area-context';
import BottomTabNavigator from './navigation/AppNavigator';
import { Provider, useDispatch } from 'react-redux';
import { useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { jwtDecode } from 'jwt-decode';
import { setUser, store } from './store';
import { NavigationContainer } from '@react-navigation/native';

const AppContent= () => {
  const dispatch = useDispatch();
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        const authData = await AsyncStorage.getItem("auth");
        if (authData) {
          const parsedAuth = JSON.parse(authData || '{}');
          const { user, token } = parsedAuth;
          if (!token) return;
          const decoded: any = jwtDecode(token);
          const currentTime = Date.now() / 1000;
          if (decoded?.exp && decoded.exp < currentTime) {
            await AsyncStorage.removeItem("auth");
            return;
          }
          dispatch(setUser({ user, token }));
        }
      } catch (error) {
        console.log("Error", error);
        await AsyncStorage.removeItem("auth");
      }
    };
    initializeAuth();
  }, [dispatch]);

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <BottomTabNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );

}
function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  )
}
export default App;
