import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import StudentDashboard from './StudentDashboard';
import StudentTasks from './StudentTasks';
import StudentNotes from './StudentNotes';
import StudentTests from './StudentTests';
import LogoutScreen from '../LogOutScreen';

const Tab = createBottomTabNavigator();
export default function StudentHome() {
  return (
    <Tab.Navigator screenOptions={{ headerShown: false }}>
      <Tab.Screen name="Dashboard" component={StudentDashboard} />
      <Tab.Screen name="My Tasks" component={StudentTasks} />
      <Tab.Screen name="Notes" component={StudentNotes} />
      <Tab.Screen name="Tests" component={StudentTests} />
           <Tab.Screen name="Logout" component={LogoutScreen} />
    </Tab.Navigator>
  );
}
