import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import TeacherDashboard from './TeacherDashboard';
import TeacherClass from './TeacherClass';
import TeacherTests from './TeacherTests';
import TeacherNotes from './TeacherNotes';

  import LogoutScreen from '../LogOutScreen';

const Tab = createBottomTabNavigator();
export default function TeacherHome() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Dashboard" component={TeacherDashboard} />
      <Tab.Screen name="Class" component={TeacherClass} />
      <Tab.Screen name="Tests" component={TeacherTests} />
      <Tab.Screen name="Notes" component={TeacherNotes} />
        <Tab.Screen name="Logout" component={LogoutScreen} />
    </Tab.Navigator>
  );
}
