import AsyncStorage from "@react-native-async-storage/async-storage";
import { useRouter, useSearchParams } from "expo-router";
import React from "react";
import { Alert, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function ReminderScreen() {
  const router = useRouter();
  const params = useSearchParams();
  const type = params.type || "reminder";

  const handleComplete = async () => {
    try {
      const progressStr = await AsyncStorage.getItem("progress");
      const progress = progressStr ? JSON.parse(progressStr) : {};
      
      // Increment the relevant counter
      const key = type + "BreaksCompleted"; // e.g., waterBreaksCompleted
      progress[key] = (progress[key] || 0) + 1;
      progress.lastResetDate = new Date().toDateString(); // keep date for daily reset
      
      await AsyncStorage.setItem("progress", JSON.stringify(progress));
      router.back();
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Could not save progress");
    }
  };

  const handleReject = () => {
    router.back(); // just go back without incrementing
  };

  const getEmojiAndText = () => {
    switch (type) {
      case "water":
        return { emoji: "💧", text: "Time to drink water!" };
      case "eye":
        return { emoji: "👀", text: "Time for an eye break!" };
      case "stretch":
        return { emoji: "🧍‍♂️", text: "Time to stretch!" };
      default:
        return { emoji: "⏰", text: "Reminder!" };
    }
  };

  const { emoji, text } = getEmojiAndText();

  return (
    <View style={styles.container}>
      <Text style={styles.reminderText}>{emoji} {text}</Text>

      <TouchableOpacity style={[styles.button, styles.complete]} onPress={handleComplete}>
        <Text style={styles.buttonText}>✅ Complete</Text>
      </TouchableOpacity>

      <TouchableOpacity style={[styles.button, styles.reject]} onPress={handleReject}>
        <Text style={styles.buttonText}>❌ Reject</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex:1,
    justifyContent:"center",
    alignItems:"center",
    backgroundColor:"#1a1a1a",
    padding: 20
  },
  reminderText: {
    color:"#fff",
    fontSize:26,
    fontWeight:"600",
    marginBottom:40,
    textAlign:"center"
  },
  button:{
    width:"80%",
    paddingVertical:14,
    borderRadius:16,
    marginBottom:20
  },
  complete:{
    backgroundColor:"#16a34a"
  },
  reject:{
    backgroundColor:"#dc2626"
  },
  buttonText:{
    color:"#fff",
    fontSize:18,
    fontWeight:"500",
    textAlign:"center"
  }
});
