// app/settings.tsx
import { Ionicons } from "@expo/vector-icons";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
    Alert,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

const SETTINGS_KEY = "userSettings";

export default function SettingsScreen() {
  const router = useRouter();

  // Work hours
  const [workStart, setWorkStart] = useState("09:00");
  const [workEnd, setWorkEnd] = useState("18:00");

  // Reminders
  const [waterInterval, setWaterInterval] = useState("45"); // minutes
  const [eyeInterval, setEyeInterval] = useState("30"); // minutes
  const [stretchInterval, setStretchInterval] = useState("60"); // minutes

  // Lunch break
  const [lunchStart, setLunchStart] = useState("13:00");
  const [lunchDuration, setLunchDuration] = useState("60"); // minutes

  // Load settings on mount
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const saved = await AsyncStorage.getItem(SETTINGS_KEY);
        if (saved) {
          const data = JSON.parse(saved);
          setWorkStart(data.workStart || "09:00");
          setWorkEnd(data.workEnd || "18:00");
          setWaterInterval(data.waterInterval || "45");
          setEyeInterval(data.eyeInterval || "30");
          setStretchInterval(data.stretchInterval || "60");
          setLunchStart(data.lunchStart || "13:00");
          setLunchDuration(data.lunchDuration || "60");
        }
      } catch (error) {
        console.error("Failed to load settings:", error);
      }
    };

    loadSettings();
  }, []);

  // Save settings
  const handleSave = async () => {
    try {
      const settings = {
        workStart,
        workEnd,
        waterInterval,
        eyeInterval,
        stretchInterval,
        lunchStart,
        lunchDuration,
      };

      await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
      Alert.alert("✅ Settings Saved", "Your preferences have been saved.");
      router.back();
    } catch (error) {
      console.error("Failed to save settings:", error);
      Alert.alert("❌ Error", "Could not save your settings.");
    }
  };

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Ionicons name="arrow-back-outline" size={26} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.title}>Settings</Text>
        <View style={{ width: 26 }} /> {/* spacer for alignment */}
      </View>

      {/* Work Hours */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🕒 Work Hours</Text>
        <View style={styles.inputRow}>
          <Text style={styles.label}>Start</Text>
          <TextInput
            style={styles.input}
            value={workStart}
            onChangeText={setWorkStart}
            placeholder="09:00"
            placeholderTextColor="#666"
          />
        </View>
        <View style={styles.inputRow}>
          <Text style={styles.label}>End</Text>
          <TextInput
            style={styles.input}
            value={workEnd}
            onChangeText={setWorkEnd}
            placeholder="18:00"
            placeholderTextColor="#666"
          />
        </View>
      </View>

      {/* Reminder Intervals */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>⏰ Reminder Intervals (minutes)</Text>

        <View style={styles.inputRow}>
          <Text style={styles.label}>💧 Hydration</Text>
          <TextInput
            style={styles.input}
            value={waterInterval}
            onChangeText={setWaterInterval}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputRow}>
          <Text style={styles.label}>👀 Eye Break</Text>
          <TextInput
            style={styles.input}
            value={eyeInterval}
            onChangeText={setEyeInterval}
            keyboardType="numeric"
          />
        </View>

        <View style={styles.inputRow}>
          <Text style={styles.label}>🧍‍♂️ Stretch</Text>
          <TextInput
            style={styles.input}
            value={stretchInterval}
            onChangeText={setStretchInterval}
            keyboardType="numeric"
          />
        </View>
      </View>

      {/* Lunch Break */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>🍱 Lunch Break</Text>
        <View style={styles.inputRow}>
          <Text style={styles.label}>Start Time</Text>
          <TextInput
            style={styles.input}
            value={lunchStart}
            onChangeText={setLunchStart}
            placeholder="13:00"
            placeholderTextColor="#666"
          />
        </View>
        <View style={styles.inputRow}>
          <Text style={styles.label}>Duration (min)</Text>
          <TextInput
            style={styles.input}
            value={lunchDuration}
            onChangeText={setLunchDuration}
            keyboardType="numeric"
          />
        </View>
      </View>

      {/* Save Button */}
      <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
        <Text style={styles.saveButtonText}>Save Settings</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f0f0f",
    paddingHorizontal: 20,
  },
  header: {
    marginTop: 40,
    marginBottom: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  backButton: {
    padding: 4,
  },
  title: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "600",
  },
  section: {
    backgroundColor: "#1a1a1a",
    borderRadius: 16,
    padding: 16,
    marginBottom: 20,
  },
  sectionTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "500",
    marginBottom: 10,
  },
  inputRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 10,
  },
  label: {
    color: "#ccc",
    fontSize: 16,
  },
  input: {
    backgroundColor: "#2a2a2a",
    color: "#fff",
    borderRadius: 8,
    padding: 8,
    width: 100,
    textAlign: "center",
  },
  saveButton: {
    backgroundColor: "#2563eb",
    borderRadius: 12,
    paddingVertical: 14,
    marginBottom: 30,
  },
  saveButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "500",
    textAlign: "center",
  },
});
