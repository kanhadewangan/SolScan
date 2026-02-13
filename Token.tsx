import React, { useEffect } from "react";
import { View, Text, ScrollView, TouchableOpacity, TextInput, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import axios from "axios";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

type RootStackParamList = {
    Info: { name: string };
    // add other routes here if needed
};

export function Token() {
    const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
    const [stockInfo, setStockInfo] = React.useState<any[]>([]);
    const [searchQuery, setSearchQuery] = React.useState("");
    const [searchResults, setSearchResults] = React.useState<any[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const response = await axios.get("https://api.freecryptoapi.com/v1/getCryptoList", {
                    headers: {
                        'Authorization': `Bearer apf7lua9vhotbegbw9ct`
                    },
                    params: {
                        limit: 10,
                        offset: 0,
                        order: "desc",
                        orderBy: "rank"
                    }
                });             
                setStockInfo(response.data.result || []);
            } catch (error) {
                console.error(error);
            }
        };
        fetchData();
    }, []);

    const fetchSearchResult = async (search: string) => {
        setSearchResults([]); // Clear previous results
        if (!search.trim()) return; // Don't search if empty
        try {
            const response = await axios.get("https://api.freecryptoapi.com/v1/getCryptoList", {
                headers: {
                    'Authorization': `Bearer ${process.env.FREECRYPTOAPI_KEY}`
                }
            });
            const filtered = response.data.result.filter((item: any) =>
                item.name.toLowerCase().includes(search.toLowerCase()) ||
                item.symbol.toLowerCase().includes(search.toLowerCase())
            );
            setSearchResults(filtered);
        } catch (err) {
            console.error(err);
        }
    };

    // Decide what to show: search results or default list
    const displayList = searchQuery.trim().length > 0 ? searchResults : stockInfo.slice(0, 10);

    return (
        <LinearGradient
            colors={['#2A7B9B', '#57C785', '#EDDD53']}
            style={{ flex: 1 }}
        >
            <View className="flex-1 items-center justify-center px-2">
                <Text className="text-white mt-10 text-3xl font-bold mb-6 tracking-wide drop-shadow-lg">
                    Crypto List
                </Text>
                <ScrollView
                    className="w-full"
                    contentContainerStyle={{
                        alignItems: 'center',
                        paddingBottom: 32,
                    }}
                    showsVerticalScrollIndicator={false}
                >
                    <TextInput
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        className="w-full bg-[#181C23] rounded-2xl p-4 mb-4 text-white"
                        placeholder="Search for a token..."
                        placeholderTextColor="#aaa"
                    />
                    <Pressable
                        onPress={() => fetchSearchResult(searchQuery)}
                        className="bg-blue-500 p-2 rounded-lg mb-4"

                    >
                        <Text className="text-white">Search</Text>
                    </Pressable>
                    {displayList.length > 0 ? (
                        displayList.map((item: any) => (
                            <TouchableOpacity
                                key={item.id}
                                onPress={() => navigation.navigate('Info', { name: item.symbol })}
                                activeOpacity={0.85}
                                className="w-full items-center"
                            >
                                <View className="flex-row justify-between items-center bg-[#181C23] rounded-2xl p-5 mb-4 w-[96%] max-w-xl shadow-lg">
                                    <Text className="text-white font-semibold text-lg flex-1 justify-center">
                                        {item.name} <Text className="text-gray-400">({item.symbol})</Text>
                                    </Text>
                                    <Text className="text-green-400 font-bold text-lg">
                                        ${item.source}
                                    </Text>
                                </View>
                            </TouchableOpacity>
                        ))
                    ) : (
                        <Text className="text-white mt-8 text-lg">Seaching...</Text>
                    )}
                </ScrollView>
            </View>
        </LinearGradient>
    );
}