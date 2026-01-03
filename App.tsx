import { AuthProvider } from "@app-context/AuthContext";
import AppNavigator from "@app-navigation/AppNavigator";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { RootSiblingParent } from "react-native-root-siblings";

const App = () => {
  return (
    <RootSiblingParent>
      <AuthProvider>
        <SafeAreaProvider>
          <AppNavigator />
        </SafeAreaProvider>
      </AuthProvider>
    </RootSiblingParent>
  );
};

export default App;
