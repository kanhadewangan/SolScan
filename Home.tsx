import React, { useEffect } from 'react';
import { View, Text, TextInput, Button, TouchableOpacity, ActivityIndicator, Pressable } from 'react-native';
import { useState } from 'react';
    
import { LinearGradient } from 'expo-linear-gradient';
import { Link } from 'expo-router';
export function Home({navigation}: any) {
    const [balance, setBalance] = useState(0);
    const [address, setAddress] = useState('');
    const [balanceFetched, setBalanceFetched] = useState(false);
    const [loading, setLoading] = useState(false);

    const fetchBalance = async () => {
        if (!address) return;
        setLoading(true);
        try {
            const res = await fetch('https://api.devnet.solana.com', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    jsonrpc: '2.0',
                    id: 1,
                    method: 'getBalance',
                    params: [address],
                }),
            });
            const data = await res.json();
            console.log('Balance in lamports:', data.result.value);
            setBalance(data.result.value / 1e9); 
            
            setBalanceFetched(true);
        } catch (error) {
            console.error('Failed to fetch balance:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <LinearGradient
            colors={['#581c87', '#7e22ce', '#581c87']}
            style={{ flex: 1 }}
            className="items-center justify-center px-6"
        >
            {/* Header */}
            <View className="mb-10 items-center">
                <Text className="text-4xl font-bold text-white tracking-tight">
                    Solana Wallet
                </Text>
                <Text className="text-sm text-gray-400 mt-2">
                    Check your balance on Devnet
                </Text>
            </View>

            <View className="w-full bg-gray-900 rounded-3xl p-6 shadow-lg border border-gray-800">
                <View className="items-center mb-8 py-6 bg-gray-800/50 rounded-2xl">
                    <Text className="text-sm text-gray-400 uppercase tracking-widest mb-1">
                        Balance
                    </Text>
                    <Text className="text-5xl font-bold text-white">
                        {balanceFetched ? balance.toFixed(4) : '—'}
                    </Text>
                    <Text className="text-lg text-purple-400 font-semibold mt-1">
                        SOL
                    </Text>
                </View>

                <Text className="text-xs text-gray-400 uppercase tracking-widest mb-2 ml-1">
                    Wallet Address
                </Text>
                <TextInput
                    className="w-full bg-gray-800 text-white text-sm rounded-xl px-4 py-4 mb-5 border border-gray-700 focus:border-purple-500"
                    placeholder="Enter your wallet address"
                    placeholderTextColor="#6b7280"
                    value={address}
                    onChangeText={setAddress}
                    autoCapitalize="none"
                    autoCorrect={false}
                />

                {/* Fetch Button */}
                <Pressable
                    className={`w-full rounded-xl py-4 items-center ${
                        loading || !address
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

                {/* Address Preview */}
                {balanceFetched && (
                    <View className="mt-5 pt-5 border-t border-gray-800">
                        <Text className="text-xs text-gray-500 uppercase tracking-widest mb-1">
                            Connected Address
                        </Text>
                        <Text className="text-xs text-gray-400" numberOfLines={1}>
                            {address}
                        </Text>
                    </View>
                )}
                
                        <Pressable
                        onPress={()=>{
                            navigation.navigate("Account")
                        }}
                        
                        className="mt-6 bg-purple-600 active:bg-purple-700 rounded-xl py-3 items-center">
                            <Text className="text-white font-bold text-base tracking-wide">
                                Go to Account
                            </Text>
                        </Pressable>
                
            </View>
            <Pressable className="mt-6 bg-purple-400 active:bg-purple-700 rounded-xl py-3 px-6"
            onPress={()=>{
                navigation.navigate("Swap")
            }}
            >
                <Text className="text-white font-bold text-base tracking-wide">
                    Go to Swap
                </Text>
            </Pressable>

            {/* Footer */}
            <Text className="text-xs text-gray-600 mt-8">
                Powered by Solana Devnet
            </Text>
        </LinearGradient>
    );
}