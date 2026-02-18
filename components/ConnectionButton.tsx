import { TouchableOpacity, Text, ActivityIndicator, View } from "react-native";
import { Ionicons } from "@expo/vector-icons";

interface Props {
  connected: boolean;
  connecting: boolean;
  publicKey: string | null;
  onConnect: () => void;
  onDisconnect: () => void;
}

export function ConnectButton({
  connected, connecting, publicKey, onConnect, onDisconnect,
}: Props) {
  if (connecting) {
    return (
      <View className="flex-row items-center px-4 py-2 rounded-2xl bg-neutral-800 gap-2">
        <ActivityIndicator size="small" color="#fff" />
        <Text className="text-white text-sm font-semibold">Connecting...</Text>
      </View>
    );
  }

  if (connected && publicKey) {
    return (
      <TouchableOpacity
        className="flex-row items-center px-4 py-2 rounded-2xl bg-[#14F19520] border border-[#14F195] gap-2"
        onPress={onDisconnect}
      >
        <Ionicons name="wallet" size={18} color="#14F195" />
        <Text className="text-[#14F195] text-sm font-semibold font-mono">
          {publicKey.slice(0, 4)}...{publicKey.slice(-4)}
        </Text>
        <Ionicons name="close-circle-outline" size={16} color="#888" />
      </TouchableOpacity>
    );
  }

  return (
    <TouchableOpacity
      className="flex-row items-center px-4 py-2 rounded-2xl bg-[#9945FF] gap-2"
      onPress={onConnect}
    >
      <Ionicons name="wallet-outline" size={18} color="#fff" />
      <Text className="text-white text-sm font-semibold">Connect Wallet</Text>
    </TouchableOpacity>
  );
}