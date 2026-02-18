import { useWallet } from "./components/wallte/useWallet";
import { ConnectButton } from "./components/ConnectionButton";
import { View, Text } from "react-native";
import { ConnectedWalletCard } from "./components/ConnectedWalletCard";
export  function ExplorerScreen() {
  const wallet = useWallet();

  return (
    <View className="flex-1 bg-white px-4 pt-8">
      {/* Header with Connect Button */}
      <View className="flex-row items-center justify-between mb-4">
        <Text className="text-2xl font-bold">◎ SolScan</Text>
        <ConnectButton
          connected={wallet.connected}
          connecting={wallet.connecting}
          publicKey={wallet.publicKey?.toBase58() ?? null}
          onConnect={wallet.connect}
          onDisconnect={wallet.disconnect}
        />
      </View>

      {/* When connected, show quick balance */}
      {wallet.connected && <ConnectedWalletCard wallet={wallet} />}

      {/* ...rest of explorer... */}
    </View>
  );
}