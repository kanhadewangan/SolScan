import { useWalletStore } from "./components/zutsand/store";
import { View, Text, Switch, TouchableOpacity, Alert } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function SettingsScreen() {
  const isDevnet = useWalletStore((s) => s.isDevnet);
  const toggleNetwork = useWalletStore((s) => s.toggleNetwork);
  const favorites = useWalletStore((s) => s.favorites);
  const searchHistory = useWalletStore((s) => s.searchHistory);
  const clearHistory = useWalletStore((s) => s.clearHistory);

  return (
    <LinearGradient
      colors={["#f3e8ff", "#e0c3fc", "#f9f9f9"]}
      className="flex-1  "
    >

      <View className="flex-1 p-5 justify-center ">
        <Text className="text-3xl font-bold text-center pb-10  text-purple-500 mb-7">⚙️ Settings</Text>

        {/* Network Toggle */}
        <View className="bg-white/95 rounded-2xl p-5 mb-5 shadow-md">
          <View className="flex-row justify-between items-center mb-2">
            <View>
              <Text className="text-lg font-semibold text-gray-800">Use Devnet</Text>
              <Text className="text-xs text-gray-500 mt-1">
                {isDevnet ? "Testing network (free SOL)" : "Real network"}
              </Text>
            </View>
            <Switch
              value={isDevnet}
              onValueChange={toggleNetwork}
              trackColor={{ true: "#A259FF", false: "#ccc" }}
              thumbColor="#fff"
            />
          </View>
        </View>

        {/* Stats */}
        <View className="bg-white/95 rounded-2xl p-5 mb-5 shadow-md">
          <View className="flex-row justify-between items-center mb-2">
            <Text className="text-lg font-semibold text-gray-800">Saved Wallets</Text>
            <Text className="text-lg font-bold text-purple-500">{favorites.length}</Text>
          </View>
          <View className="flex-row justify-between items-center">
            <Text className="text-lg font-semibold text-gray-800">Search History</Text>
            <Text className="text-lg font-bold text-purple-500">{searchHistory.length}</Text>
          </View>
        </View>

        {/* Clear History */}
        <TouchableOpacity
          className="mt-8 p-4 bg-red-500 rounded-xl items-center shadow"
          onPress={() => {
            Alert.alert(
              "Clear History",
              "This will remove all your search history. Favorites won't be affected.",
              [
                { text: "Cancel", style: "cancel" },
                { text: "Clear", style: "destructive", onPress: clearHistory },
              ]
            );
          }}
        >
          <Text className="text-white font-bold text-base tracking-wide">Clear Search History</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}