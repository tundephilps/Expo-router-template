import { Tabs } from "expo-router";
import CustomTabBar from "../../src/components/CustomTabBar";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
      tabBar={(props) => <CustomTabBar {...props} />}
    >
      <Tabs.Screen name="profile" />
      <Tabs.Screen name="network" />
      <Tabs.Screen name="messages" />
      <Tabs.Screen name="chats" />
      <Tabs.Screen name="search" />
    </Tabs>
  );
}