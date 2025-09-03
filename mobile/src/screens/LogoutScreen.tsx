// src/screens/LogoutScreen.tsx
import React, { useEffect } from "react";
import { View, ActivityIndicator } from "react-native";
import { logout } from "../api/firebase";

export default function LogoutScreen() {
  useEffect(() => {
    logout();
  }, []);

  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <ActivityIndicator size="large" />
    </View>
  );
}
