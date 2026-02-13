import React, { useEffect, useState } from "react";
import { View, Text, TextInput, Pressable, Image } from "react-native";
import axios from "axios";
import { LinearGradient } from "expo-linear-gradient";
export function Swap({ navigation }: any) {
    const [amount, setAmount] = useState(""); // keep as string for TextInput
    const [solPrice, setSolPrice] = useState<number | null>(null);

    // Fetch SOL price when component mounts or amount changes
    useEffect(() => {
        async function fetchQuote() {
            try {
                const response = await axios.get('https://api.binance.com/api/v3/ticker/price?symbol=SOLUSDT');
                setSolPrice(parseFloat(response.data.price));
            } catch (error) {
                console.error(error);
            }
        }
        fetchQuote();
    }, []);

    // Calculate SOL amount and USD value
    const usdcAmount = parseFloat(amount) || 0;
    const solAmount = solPrice ? (usdcAmount / solPrice) : 0;

    return (
        <LinearGradient
            colors={['#2A7B9B', '#57C785','#EDDD53']}
            style={{ flex: 1 }}
        >
        <View className="flex-1 items-center justify-center"
           
        >
            <View className="w-[95%] max-w-md bg-[#181C23] rounded-2xl p-4 shadow-lg border border-[#23272F]">
                {/* Tabs and actions */}
                <View className="flex-row items-center justify-between mb-4">
                    <View className="flex-row space-x-4">
                        <Text className="text-[#A259FF] font-semibold px-2 py-1 rounded-lg bg-[#23272F]">Market</Text>
                        <Text className="text-gray-400 font-semibold px-2 py-1">Limit</Text>
                        <Text className="text-gray-400 font-semibold px-2 py-1">Recurring</Text>
                    </View>
                    <View className="flex-row space-x-2 items-center">
                        <Pressable className="flex-row items-center bg-[#23272F] px-2 py-1 rounded-lg">
                            <Text className="text-gray-300 text-xs">Paste CA</Text>
                        </Pressable>
                        <View className="flex-row items-center bg-[#23272F] px-2 py-1 rounded-lg">
                            <View className="w-2 h-2 rounded-full bg-[#A259FF] mr-1" />
                            <Text className="text-[#A259FF] text-xs font-semibold">Ultra</Text>
                        </View>
                    </View>
                </View>

                {/* Sell Section */}
                <View className="bg-[#23272F] rounded-xl p-4 mb-2">
                    <Text className="text-gray-400 mb-2">Sell</Text>
                    <View className="flex-row items-center justify-between">
                        <View className="flex-row items-center space-x-2">
                            {/* USDC Icon */}
                            <View className="w-8 h-8 rounded-full bg-[#2D374B] items-center justify-center mr-2">
                                <Image
                                    source={{ uri: "https://cryptologos.cc/logos/usd-coin-usdc-logo.png?v=026" }}
                                    className="w-8 h-8 rounded-full"
                                />
                            </View>
                            <Text className="text-white font-semibold text-base">USDC</Text>
                        </View>
                        <TextInput
                            className="text-right text-3xl text-white bg-transparent"
                            value={amount}
                            onChangeText={setAmount}
                            keyboardType="numeric"
                            placeholder="0.00"
                            placeholderTextColor="#A3A3A3"
                            style={{ minWidth: 80 }}
                        />
                    </View>
                    <Text className="text-right text-gray-500 mt-1">${usdcAmount.toFixed(2)}</Text>
                </View>

                {/* Swap Icon */}
                <View className="items-center -my-2">
                    <View className="bg-[#181C23] border-2 border-[#23272F] rounded-full p-2">
                        <Text className="text-[#A259FF] text-xl">⇅</Text>
                    </View>
                </View>

                {/* Buy Section */}
                <View className="bg-[#23272F] rounded-xl p-4 mt-2">
                    <Text className="text-gray-400 mb-2">Buy</Text>
                    <View className="flex-row items-center justify-between">
                        <View className="flex-row items-center space-x-2">
                            {/* SOL Icon */}
                            <View className="w-8 h-8 rounded-full bg-[#2D374B] items-center justify-center mr-2">
                                <Image
                                    source={{ uri: "https://cryptologos.cc/logos/solana-sol-logo.png?v=026" }}
                                    className="w-8 h-8 rounded-full"
                                />
                            </View>
                            <Text className="text-white font-semibold text-base">SOL</Text>
                        </View>
                        <Text className="text-3xl text-white">{solAmount ? solAmount.toFixed(4) : "0"}</Text>
                    </View>
                    <Text className="text-right text-gray-500 mt-1">
                        {solPrice ? `$${(solAmount * solPrice).toFixed(2)}` : "$0"}
                    </Text>
                </View>

                {/* Connect Button */}
                <Pressable className="bg-[#A259FF] rounded-xl py-4 mt-6">
                    <Text className="text-white text-center text-lg font-bold">Connect</Text>
                </Pressable>
            </View>
        </View>
        </LinearGradient>
    );
}