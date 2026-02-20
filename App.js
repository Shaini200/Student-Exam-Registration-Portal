import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "./Screens/HomeScreens";
import LoginScreen from "./Screens/LoginScreen";
import RecordScreen from "./Screens/RecordScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Login"
        screenOptions={{
          headerStyle: { backgroundColor: "#1e3a8a" },
          headerTintColor: "#fff",
          headerTitleStyle: { fontWeight: "bold" },
        }}
      >
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ title: "Student Login" }}
        />
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Select Subjects" }}
        />
        <Stack.Screen
          name="Record"
          component={RecordScreen}
          options={{ title: "Registration Details" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
