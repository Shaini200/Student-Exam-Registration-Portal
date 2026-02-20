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
  { id: 1, name: "Fundamentals of Web Technologies", code: "TICT1142" },
  { id: 2, name: "Principles of Management", code: "TICT1152" },
  { id: 3, name: "Essentials of ICT", code: "TICT1114" },
  { id: 4, name: "Mathematics for Technology", code: "TICT1123" },
  { id: 5, name: "Fundamentals of Computer Programming", code: "TICT1134" },
  { id: 6, name: "Computational Engineering Drawing", code: "TICT1252" },
  { id: 7, name: "Electronics and Digital Circuit Design", code: "TICT1243" },
  { id: 8, name: "Object Oriented Programming", code: "TICT1224" },
  { id: 9, name: "Multimedia Design and Technologies", code: "TICT2142" },
  { id: 10, name: "Statistics for Technology", code: "TICT2122" },
  { id: 11, name: "Computer Graphics", code: " TICT2244" },
  { id: 12, name: "Cloud Application", code: "TICT4241" },
  { id: 13, name: "Database Management Systems", code: "TICT2233" },
  { id: 14, name: "Computer Networks", code: "TICT2222" },
  { id: 15, name: "Software Engineering", code: "TICT3153" },
  { id: 16, name: "Information Security", code: "TICT3162" },
  { id: 17, name: "Green Computing", code: "TICT3252" },
  { id: 18, name: "Mobile Computing", code: "TICT3243" },
  { id: 19, name: "Applied Bio-informatics", code: "TICT4245" },
  { id: 20, name: "Mobile Application Development", code: "TICT4153" },
];

const HomeScreens = ({ route, navigation }) => {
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
    backgroundColor: "#cbdae9",
  },
  scrollView: {
    flex: 1,
  },
  header: {
    backgroundColor: "#dae6fa",
    padding: 20,
    marginBottom: 16,
    shadowColor: "#171616",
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
    color: "#020d29",
    marginBottom: 4,
  },
  instructionText: {
    fontSize: 14,
    color: "#686d73",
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
    borderColor: "#051a55",
    backgroundColor: "#dde8f7",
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
    backgroundColor: "#0a1e54",
    borderColor: "#071d5a",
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
    color: "#0a246b",
  },
  subjectCode: {
    fontSize: 14,
    color: "#64748b",
  },
  subjectCodeSelected: {
    color: "#072350",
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
    backgroundColor: "#0c215d",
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

export default HomeScreens;
