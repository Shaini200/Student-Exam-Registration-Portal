import { useState } from "react";
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

// Pre-defined user records
const users = [
  { username: "2019ICTS01", password: "student123" },
  { username: "2019ICTS02", password: "student123" },
  { username: "2019ICTS03", password: "student123" },
  { username: "2019ICTS04", password: "student123" },
  { username: "2019ICTS05", password: "student123" },
  { username: "2019ICTS06", password: "student123" },
  { username: "2019ICTS07", password: "student123" },
  { username: "2019ICTS08", password: "student123" },
  { username: "2019ICTS09", password: "student123" },
  { username: "2019ICTS10", password: "student123" },
  { username: "2019ICTS19", password: "student123" },
];

const LoginScreen = ({ navigation }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const trimmedUsername = username.trim().toUpperCase();
    const trimmedPassword = password.trim();

    if (!trimmedUsername || !trimmedPassword) {
      Alert.alert(
        "Error",
        "Please enter both registration number and password",
      );
      return;
    }

    const user = users.find(
      (u) => u.username === trimmedUsername && u.password === trimmedPassword,
    );

    if (user) {
      navigation.navigate("Home", { username: trimmedUsername });
    } else {
      Alert.alert("Error", "Invalid registration number or password");
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.content}>
          <View style={styles.headerContainer}>
            <Text style={styles.title}>Student Exam Registration Portal</Text>
            <Text style={styles.subtitle}>University of Vavuniya</Text>
          </View>

          <View style={styles.formContainer}>
            <Text style={styles.label}>Registration Number</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your registration number"
              placeholderTextColor="#94a3b8"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="characters"
            />

            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              placeholder="Enter your password"
              placeholderTextColor="#94a3b8"
              value={password}
              onChangeText={setPassword}
              secureTextEntry
            />

            <TouchableOpacity
              style={styles.button}
              onPress={handleLogin}
              activeOpacity={0.8}
            >
              <Text style={styles.buttonText}>Login</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f5f9",
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: "center",
  },
  content: {
    padding: 20,
  },
  headerContainer: {
    alignItems: "center",
    marginBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#1e3a8a",
    textAlign: "center",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#64748b",
    textAlign: "center",
  },
  formContainer: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 24,
    elevation: 3,
  },
  label: {
    fontSize: 16,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
    color: "#1e293b",
  },
  button: {
    backgroundColor: "#1e3a8a",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
  infoContainer: {
    marginTop: 24,
    padding: 12,
    backgroundColor: "#f0f9ff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#bfdbfe",
  },
  infoTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#1e40af",
    marginBottom: 6,
  },
  infoText: {
    fontSize: 13,
    color: "#3b82f6",
    marginBottom: 2,
  },
});

export default LoginScreen;
