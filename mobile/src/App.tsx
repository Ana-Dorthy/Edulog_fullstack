import React, { useEffect, useState } from 'react';
import { Provider as PaperProvider } from 'react-native-paper';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from './screens/LoginScreen';
import TeacherHome from './screens/teacher/TeacherHome';
import StudentHome from './screens/student/StudentHome';
import { theme } from './theme/theme';
import * as Notifications from 'expo-notifications';
import { auth } from './api/firebase';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { View, ActivityIndicator } from 'react-native';

const Stack = createNativeStackNavigator();

export default function App() {
  const [role, setRole] = useState<'teacher' | 'student' | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const sub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setRole(null);
        setLoading(false);
        return;
      }

      try {
        // 🔄 force refresh token to get latest custom claims
        await user.getIdToken(true);
        const token = await user.getIdTokenResult();
        const roleClaim = token.claims.role;

        if (roleClaim === 'teacher') {
          setRole('teacher');
        } else if (roleClaim === 'student') {
          setRole('student');
        } else {
          // 🚨 no role yet → stay on login
          console.log("No role claim set yet");
          await signOut(auth); // optional: force back to login
          setRole(null);
        }
      } catch (error) {
        console.error('Error fetching token:', error);
        setRole(null); // default to login if error
      } finally {
        setLoading(false);
      }
    });

    return () => sub();
  }, []);

  useEffect(() => {
    Notifications.setNotificationHandler({
      handleNotification: async () => ({
        shouldShowAlert: true,
        shouldPlaySound: false,
        shouldSetBadge: false,
      }),
    });
  }, []);

  if (loading) {
    // Simple splash loader
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  return (
    <PaperProvider theme={theme}>
      <NavigationContainer theme={DarkTheme}>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {!role ? (
            <Stack.Screen name="Login" component={LoginScreen} />
          ) : role === 'teacher' ? (
            <Stack.Screen name="TeacherHome" component={TeacherHome} />
          ) : (
            <Stack.Screen name="StudentHome" component={StudentHome} />
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}
