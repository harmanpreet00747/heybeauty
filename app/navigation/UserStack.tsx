import Home from "@/screens/Home";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import UserTabs from "./UserTabs";

export type UserStackParamList = {
  Tabs: undefined;
};

const Stack = createNativeStackNavigator<UserStackParamList>();

const UserStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Stack.Screen name="Tabs" component={UserTabs} />
    </Stack.Navigator>
  );
};

export default UserStack;
