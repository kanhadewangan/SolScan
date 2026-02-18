import React, { useState } from 'react';
import { View, Text, TextInput, ActivityIndicator, Pressable, SafeAreaView, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useWalletStore } from 'components/zutsand/store';
import { FavoriteButton } from 'favorites';
export function Home({ navigation }: any) {
    const [balance, setBalance] = useState(0);
    const [address, setAddress] = useState('');
    const [balanceFetched, setBalanceFetched] = useState(false);
    const [loading, setLoading] = useState(false);
    const favorites = useWalletStore((s) => s.favorites);
    const addHistory = useWalletStore((s) => s.addToHistory);
    const searchHistory = useWalletStore((s) => s.searchHistory);
    const isDevnet = useWalletStore((s) => s.isDevnet);
    const rpc = isDevnet ? "https://api.devnet.solana.com" : "https://api.mainnet-beta.solana.com";

    const handleSearch = async (address: string) => {
        addHistory(address);
    };

    const fetchBalance = async () => {
        if (!address) return;
        setLoading(true);
        try {
            const res = await fetch(rpc, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    jsonrpc: '2.0',
                    id: 1,
                    method: 'getBalance',
                    params: [address],
                }),
            });
            const data = await res.json();
            if (data.result && typeof data.result.value === 'number') {
                setBalance(data.result.value / 1e9);
                setBalanceFetched(true);
            } else {
                setBalanceFetched(false);
                setBalance(0);
            }
        } catch (error) {
            setBalanceFetched(false);
            setBalance(0);
        } finally {
            setLoading(false);
        }
    };

    return (
        <LinearGradient
            colors={['#581c87', '#7e22ce', '#581c87']}
            className="flex-1"
        >
            <SafeAreaView className="flex-1">
                <KeyboardAvoidingView
                    behavior={Platform.OS === "ios" ? "padding" : undefined}
                    className="flex-1"
                >
                    <ScrollView
                        contentContainerStyle={{ flexGrow: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 16, paddingVertical: 24 }}
                        keyboardShouldPersistTaps="handled"
                    >
                        {/* Header */}
                        <View className="items-center mb-6">
                            <Text className="text-3xl font-bold text-white tracking-tight">
                                Solana Wallet
                            </Text>
                            <Text className="text-xs text-gray-300 mt-1">
                                Check your balance on Devnet or Mainnet
                            </Text>
                            <Pressable
                                className="px-3 py-2 bg-indigo-400 rounded-md mt-2"
                                onPress={() => {
                                    alert(isDevnet ? "Switching to Mainnet..." : "Switching to Devnet...");
                                    useWalletStore.setState((s) => ({ isDevnet: !s.isDevnet }));
                                }}>
                                <Text className="text-xs text-white">Toggle Network</Text>
                            </Pressable>
                            <Text className={`text-xs mt-1 ${isDevnet ? "text-yellow-300" : "text-green-300"}`}>
                                {isDevnet ? "Currently on Devnet" : "Currently on Mainnet"}
                            </Text>
                        </View>

                        {/* Main Card */}
                        <View className="w-full max-w-md bg-gray-900 rounded-3xl p-5 shadow-lg border border-gray-800">
                            <View className="items-center mb-6 py-5 bg-gray-800/50 rounded-2xl">
                                <Text className="text-xs text-gray-400 uppercase tracking-widest mb-1">
                                    Balance
                                </Text>
                                <Text className="text-4xl font-bold text-white">
                                    {balanceFetched ? balance.toFixed(4) : '—'}
                                </Text>
                                <Text className="text-base text-purple-400 font-semibold mt-1">
                                    SOL
                                </Text>
                            </View>

                            <Text className="text-xs text-gray-400 uppercase tracking-widest mb-2 ml-1">
                                Wallet Address
                            </Text>
                            <TextInput
                                className="w-full bg-gray-800 text-white text-sm rounded-xl px-4 py-3 mb-4 border border-gray-700"
                                placeholder="Enter your wallet address"
                                placeholderTextColor="#6b7280"
                                value={address}
                                onChangeText={(addr) => {
                                    setAddress(addr);
                                    addHistory(addr);
                                }}
                                autoCapitalize="none"
                                autoCorrect={false}
                            />

                            {/* Fetch Button */}
                            <Pressable
                                className={`w-full rounded-xl py-3 items-center mb-2 ${loading || !address
                                    ? 'bg-purple-500/30'
                                    : 'bg-purple-600 active:bg-purple-700'
                                    }`}
                                onPress={fetchBalance}
                                disabled={loading || !address}
                            >
                                {loading ? (
                                    <ActivityIndicator color="#fff" />
                                ) : (
                                    <Text className="text-white font-bold text-base tracking-wide">
                                        Fetch Balance
                                    </Text>
                                )}
                            </Pressable>

                            
                            {/* Recent Addresses */}
                            {searchHistory.length > 0 && (
                                <View className="mt-4">
                                    <Text className="text-xs text-gray-400 uppercase tracking-widest mb-2 ml-1">
                                        Recent Addresses
                                    </Text>
                                    {searchHistory.slice(0, 3).map((addr, idx) => (
                                        <Pressable
                                            key={idx}
                                            onPress={() => {
                                                setAddress(addr);
                                                handleSearch(addr);
                                            }}
                                            className="px-3 py-2 rounded-lg bg-gray-800/50 mb-2"
                                        >
                                            <View className="flex-row items-center justify-between">
                                                <Text className="text-xs text-gray-300 flex-1 mr-2" numberOfLines={1}>
                                                    {addr}
                                                </Text>
                                                <FavoriteButton address={addr} />
                                            </View>
                                        </Pressable>
                                    ))}
                                </View>
                            )}

                            <Pressable
                                onPress={() => navigation.navigate("Account")}
                                className="mt-5 bg-purple-600 active:bg-purple-700 rounded-xl py-3 items-center"
                            >
                                <Text className="text-white font-bold text-base tracking-wide">
                                    Go to Account
                                </Text>
                            </Pressable>
                        </View>

                        <Pressable
                            className="mt-6 bg-purple-400 active:bg-purple-700 rounded-xl py-3 px-6 w-full max-w-md"
                            onPress={() => navigation.navigate("Swap")}
                        >
                            <Text className="text-white font-bold text-base tracking-wide text-center">
                                Go to Swap
                            </Text>
                        </Pressable>

                        {/* Footer */}
                        <Text className="text-xs text-gray-400 mt-8 text-center">
                            Powered by Solana Devnet
                        </Text>
                    </ScrollView>
                </KeyboardAvoidingView>
            </SafeAreaView>
        </LinearGradient>
    );
}