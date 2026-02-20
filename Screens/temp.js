import { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const subjects = [
  { id: 1, name: "Mobile Application Development", code: "TICT4242" },
  { id: 2, name: "Cloud Application", code: "TICT4241" },
  { id: 3, name: "Database Management Systems", code: "TICT4243" },
  { id: 4, name: "Software Engineering", code: "TICT4244" },
  { id: 5, name: "Network Security", code: "TICT4245" },
  { id: 6, name: "Intelligence System", code: "TICT4246" },
];

const HomeScreen = ({ route, navigation }) => {
  const { username } = route.params;
  const [selectedSubjects, setSelectedSubjects] = useState([]);

  const toggleSubject = (subject) => {
    if (selectedSubjects.find((s) => s.id === subject.id)) {
      setSelectedSubjects(selectedSubjects.filter((s) => s.id !== subject.id));
    } else {
      setSelectedSubjects([...selectedSubjects, subject]);
    }
  };

  const handleProceed = () => {
    if (selectedSubjects.length === 0) {
      Alert.alert("Error", "Please select at least one subject");
      return;
    }

    navigation.navigate("Record", {
      username,
      selectedSubjects,
    });
  };

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.welcomeText}>Welcome, {username}</Text>
          <Text style={styles.instructionText}>
            Select subjects for exam registration
          </Text>
        </View>

        <View style={styles.subjectsContainer}>
          {subjects.map((subject) => {
            const isSelected = selectedSubjects.find(
              (s) => s.id === subject.id,
            );
            return (
              <TouchableOpacity
                key={subject.id}
                style={[
                  styles.subjectCard,
                  isSelected && styles.subjectCardSelected,
                ]}
                onPress={() => toggleSubject(subject)}
              >
                <View style={styles.checkboxContainer}>
                  <View
                    style={[
                      styles.checkbox,
                      isSelected && styles.checkboxSelected,
                    ]}
                  >
                    {isSelected && <Text style={styles.checkmark}>✓</Text>}
                  </View>
                </View>
                <View style={styles.subjectInfo}>
                  <Text
                    style={[
                      styles.subjectName,
                      isSelected && styles.subjectNameSelected,
                    ]}
                  >
                    {subject.name}
                  </Text>
                  <Text
                    style={[
                      styles.subjectCode,
                      isSelected && styles.subjectCodeSelected,
                    ]}
                  >
                    {subject.code}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>

        <View style={styles.selectedContainer}>
          <Text style={styles.selectedText}>
            Selected: {selectedSubjects.length} subject(s)
          </Text>
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.proceedButton} onPress={handleProceed}>
          <Text style={styles.proceedButtonText}>Proceed</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f5f9",
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: "#ffffff",
    padding: 20,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  welcomeText: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#1e3a8a",
    marginBottom: 4,
  },
  instructionText: {
    fontSize: 14,
    color: "#64748b",
  },
  subjectsContainer: {
    padding: 16,
  },
  subjectCard: {
    backgroundColor: "#ffffff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 2,
    borderColor: "#e2e8f0",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  subjectCardSelected: {
    borderColor: "#1e3a8a",
    backgroundColor: "#eff6ff",
  },
  checkboxContainer: {
    marginRight: 12,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: "#cbd5e1",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#ffffff",
  },
  checkboxSelected: {
    backgroundColor: "#1e3a8a",
    borderColor: "#1e3a8a",
  },
  checkmark: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
  subjectInfo: {
    flex: 1,
  },
  subjectName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 4,
  },
  subjectNameSelected: {
    color: "#1e3a8a",
  },
  subjectCode: {
    fontSize: 14,
    color: "#64748b",
  },
  subjectCodeSelected: {
    color: "#3b82f6",
  },
  selectedContainer: {
    padding: 16,
    paddingTop: 0,
  },
  selectedText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#1e3a8a",
    textAlign: "center",
  },
  footer: {
    backgroundColor: "#ffffff",
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#e2e8f0",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: -2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  proceedButton: {
    backgroundColor: "#1e3a8a",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    shadowColor: "#1e3a8a",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  proceedButtonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default HomeScreen;
