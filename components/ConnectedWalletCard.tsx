import { View, Text } from "react-native";

interface Props {
  wallet: {
    publicKey: { toBase58: () => string } | null;
    // Optionally add balance and other wallet properties here
  };
}

export function ConnectedWalletCard({ wallet }: Props) {
  return (
    <View className="bg-gray-100 rounded-xl p-4 mb-4">
      <Text className="text-xs text-gray-500 mb-1">Wallet Address</Text>
      <Text className="font-mono text-base text-gray-800 mb-2">
        {wallet.publicKey ? wallet.publicKey.toBase58() : "N/A"}
      </Text>
      {/* Placeholder for balance, replace with actual balance if available */}
      <Text className="text-xs text-gray-500">Balance: --</Text>
    </View>
  );
}
