// src/screens/DashboardScreen.tsx
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type Settings = {
  workStart: string;
  workEnd: string;
  eyeInterval: string;
  waterInterval: string;
  stretchInterval: string;
  lunchTime: string;
};

const DashboardScreen = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [settings, setSettings] = useState<Settings | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  // Load settings from AsyncStorage
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const saved = await AsyncStorage.getItem("settings");
        if (saved) setSettings(JSON.parse(saved));
      } catch (error) {
        console.error("Failed to load settings:", error);
      } finally {
        setLoading(false);
      }
    };
    loadSettings();
  }, []);

  if (loading) {
    return (
      <View style={[styles.container, { justifyContent: "center", alignItems: "center" }]}>
        <ActivityIndicator size="large" color="#2563eb" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Dashboard</Text>
        <TouchableOpacity onPress={() => router.push("/settings")}>
          <Ionicons name="settings-outline" size={26} color="#ffffff" />
        </TouchableOpacity>
      </View>

      <View style={styles.inner}>
        <Text style={styles.greeting}>🌞 Good Morning, Akhilendre!</Text>
        {settings ? (
          <Text style={styles.workHours}>
            Work Hours: {settings.workStart} – {settings.workEnd}
          </Text>
        ) : (
          <Text style={styles.workHours}>Set your work hours in Settings ⚙️</Text>
        )}

        {/* Stats Section */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Today’s Progress</Text>
          <View style={styles.row}>
            <Text style={styles.label}>💧 Water Breaks:</Text>
            <Text style={styles.value}>3 / 6</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>👀 Eye Breaks:</Text>
            <Text style={styles.value}>4 / 8</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>🧍 Stretch Breaks:</Text>
            <Text style={styles.value}>2 / 4</Text>
          </View>
        </View>

        {/* Reminder Details */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Reminder Intervals</Text>
          {settings ? (
            <>
              <Text style={styles.reminderText}>💧 Water every {settings.waterInterval} min</Text>
              <Text style={styles.reminderText}>👀 Eye break every {settings.eyeInterval} min</Text>
              <Text style={styles.reminderText}>🧍 Stretch every {settings.stretchInterval} min</Text>
              <Text style={styles.reminderText}>🍱 Lunch at {settings.lunchTime}</Text>
            </>
          ) : (
            <Text style={styles.reminderText}>No settings found</Text>
          )}
        </View>

        {/* Next Reminder */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Next Reminder</Text>
          <Text style={styles.reminderText}>💧 Drink water in 12 minutes ⏱️</Text>
        </View>

        {/* Pause Button */}
        <TouchableOpacity
          onPress={() => setIsPaused(!isPaused)}
          style={[styles.button, isPaused ? styles.resumeButton : styles.pauseButton]}
        >
          <Text style={styles.buttonText}>
            {isPaused ? "Resume Reminders" : "Pause All Reminders"}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a1a1a",
  },
  header: {
    marginTop: 40,
    paddingHorizontal: 24,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  headerTitle: {
    color: "#ffffff",
    fontSize: 22,
    fontWeight: "600",
  },
  inner: {
    padding: 24,
  },
  greeting: {
    color: "#ffffff",
    fontSize: 24,
    fontWeight: "600",
    marginBottom: 8,
  },
  workHours: {
    color: "#b0b0b0",
    marginBottom: 24,
  },
  card: {
    backgroundColor: "#2a2a2a",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },
  cardTitle: {
    color: "#ffffff",
    fontSize: 18,
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  label: {
    color: "#cccccc",
  },
  value: {
    color: "#ffffff",
    fontWeight: "500",
  },
  reminderText: {
    color: "#cccccc",
    marginBottom: 6,
  },
  button: {
    borderRadius: 20,
    paddingVertical: 14,
    marginTop: 16,
  },
  pauseButton: {
    backgroundColor: "#dc2626", // red
  },
  resumeButton: {
    backgroundColor: "#16a34a", // green
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "500",
    textAlign: "center",
  },
});

export default DashboardScreen;
