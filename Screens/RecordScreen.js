import { useState } from "react";
import {
  Alert,
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const paymentDetails = [
  {
    id: "1",
    type: "Payment for Medical",
    amount: "LKR 500",
    description: "Medical certificate submission",
  },
  {
    id: "2",
    type: "Payment for Resit",
    amount: "LKR 250",
    description: "Re-examination fee",
  },
  {
    id: "3",
    type: "Payment for Update",
    amount: "LKR 250",
    description: "Registration update fee",
  },
];

const RecordScreen = ({ route, navigation }) => {
  const { username, selectedSubjects } = route.params;
  const [examType, setExamType] = useState("");
  const [studentName, setStudentName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleConfirm = () => {
    if (!studentName || !email || !phone || !examType) {
      Alert.alert("Error", "Please fill all the fields");
      return;
    }

    const selectedPayment = paymentDetails.find((p) =>
      p.type.toLowerCase().includes(examType.toLowerCase()),
    );

    Alert.alert(
      "Registration Confirmed",
      `Student: ${studentName}\nRegistration: ${username}\nExam Type: ${examType}\nSubjects: ${selectedSubjects.length}\nPayment: ${selectedPayment ? selectedPayment.amount : "N/A"}`,
      [
        {
          text: "OK",
          onPress: () => navigation.navigate("Home", { username }),
        },
      ],
    );
  };

  const renderPaymentItem = ({ item }) => (
    <View style={styles.paymentCard}>
      <View style={styles.paymentHeader}>
        <Text style={styles.paymentType}>{item.type}</Text>
        <Text style={styles.paymentAmount}>{item.amount}</Text>
      </View>
      <Text style={styles.paymentDescription}>{item.description}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.headerText}>Registration Details</Text>
          <Text style={styles.subHeaderText}>
            Complete your exam registration
          </Text>
        </View>

        <View style={styles.formContainer}>
          <Text style={styles.sectionTitle}>Student Information</Text>

          <Text style={styles.label}>Registration Number</Text>
          <TextInput
            style={[styles.input, styles.disabledInput]}
            value={username}
            editable={false}
          />

          <Text style={styles.label}>Full Name</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your full name"
            placeholderTextColor="#94a3b8"
            value={studentName}
            onChangeText={setStudentName}
          />

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your email"
            placeholderTextColor="#94a3b8"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Phone Number</Text>
          <TextInput
            style={styles.input}
            placeholder="Enter your phone number"
            placeholderTextColor="#94a3b8"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
          />

          <Text style={styles.label}>Type of Exam Entry *</Text>
          <View style={styles.radioContainer}>
            {["Medical", "Resit", "Update"].map((type) => (
              <TouchableOpacity
                key={type}
                style={styles.radioButton}
                onPress={() => setExamType(type)}
              >
                <View
                  style={[
                    styles.radioCircle,
                    examType === type && styles.radioCircleSelected,
                  ]}
                >
                  {examType === type && <View style={styles.radioDot} />}
                </View>
                <Text style={styles.radioText}>{type}</Text>
              </TouchableOpacity>
            ))}
          </View>

          <View style={styles.selectedSubjectsContainer}>
            <Text style={styles.label}>
              Selected Subjects ({selectedSubjects.length})
            </Text>
            {selectedSubjects.map((subject, index) => (
              <Text key={subject.id} style={styles.subjectItem}>
                {index + 1}. {subject.name}
              </Text>
            ))}
          </View>
        </View>

        <View style={styles.paymentContainer}>
          <Text style={styles.sectionTitle}>Payment Details</Text>
          <FlatList
            data={paymentDetails}
            renderItem={renderPaymentItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        </View>
      </ScrollView>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.confirmButton} onPress={handleConfirm}>
          <Text style={styles.confirmButtonText}>Confirm Registration</Text>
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
    backgroundColor: "#1e3a8a",
    padding: 20,
    marginBottom: 16,
  },
  headerText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 4,
  },
  subHeaderText: {
    fontSize: 14,
    color: "#bfdbfe",
  },
  formContainer: {
    backgroundColor: "#ffffff",
    margin: 16,
    marginTop: 0,
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#1e3a8a",
    marginBottom: 16,
  },
  label: {
    fontSize: 15,
    fontWeight: "600",
    color: "#334155",
    marginBottom: 8,
    marginTop: 8,
  },
  input: {
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: "#cbd5e1",
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    marginBottom: 12,
    color: "#1e293b",
  },
  disabledInput: {
    backgroundColor: "#e2e8f0",
    color: "#64748b",
  },
  radioContainer: {
    marginBottom: 16,
  },
  radioButton: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    paddingVertical: 8,
  },
  radioCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: "#cbd5e1",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  radioCircleSelected: {
    borderColor: "#1e3a8a",
  },
  radioDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: "#1e3a8a",
  },
  radioText: {
    fontSize: 16,
    color: "#334155",
  },
  selectedSubjectsContainer: {
    marginTop: 8,
    padding: 12,
    backgroundColor: "#f0f9ff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#bfdbfe",
  },
  subjectItem: {
    fontSize: 14,
    color: "#1e40af",
    marginBottom: 4,
  },
  paymentContainer: {
    backgroundColor: "#ffffff",
    margin: 16,
    marginTop: 0,
    padding: 20,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  paymentCard: {
    backgroundColor: "#f8fafc",
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: "#1e3a8a",
  },
  paymentHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  paymentType: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1e3a8a",
    flex: 1,
  },
  paymentAmount: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#059669",
  },
  paymentDescription: {
    fontSize: 13,
    color: "#64748b",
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
  confirmButton: {
    backgroundColor: "#059669",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    shadowColor: "#059669",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
  confirmButtonText: {
    color: "#ffffff",
    fontSize: 18,
    fontWeight: "bold",
  },
});

export default RecordScreen;
