import AshIcon from "@/components/ui/AshIcon";
import { Colors } from "@/constants/colors";
import Home from "@/screens/Home";
import Profile from "@/screens/Profile";
import Reels from "@/screens/Reels";
import Search from "@/screens/Search";
import Shop from "@/screens/Shop";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

const Tabs = createBottomTabNavigator();

const UserTabs = () => {
  return (
    <Tabs.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: Colors.pink,
        tabBarStyle: {
          height: 65,
          paddingBottom: 10,
          paddingTop: 5,
          borderTopWidth: 1,
        },

        tabBarHideOnKeyboard: true,
        tabBarLabelStyle: {
          fontSize: 11,
        },
      }}
    >
      <Tabs.Screen
        options={{
          tabBarIcon: ({ color, size }) => (
            <AshIcon type="Octicons" name="home" size={size} color={color} />
          ),
        }}
        name="Home"
        component={Home}
      />
      <Tabs.Screen
        options={{
          tabBarIcon: ({ color, size }) => (
            <AshIcon type="Feather" name="film" size={size} color={color} />
          ),
        }}
        name="Reels"
        component={Reels}
      />
      <Tabs.Screen
        options={{
          tabBarIcon: ({ color, size }) => (
            <AshIcon type="Feather" name="search" size={size} color={color} />
          ),
        }}
        name="Search"
        component={Search}
      />
      <Tabs.Screen
        options={{
          tabBarIcon: ({ color, size }) => (
            <AshIcon
              type="Feather"
              name="shopping-bag"
              size={size}
              color={color}
            />
          ),
        }}
        name="Shop"
        component={Shop}
      />
      <Tabs.Screen
        options={{
          tabBarIcon: ({ color, size }) => (
            <AshIcon type="Feather" name="calendar" size={size} color={color} />
          ),
        }}
        name="Profile"
        component={Profile}
      />
    </Tabs.Navigator>
  );
};

export default UserTabs;
