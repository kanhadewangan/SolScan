import React from "react";
import { View, Text, TextInput, Button, TouchableOpacity, ActivityIndicator } from "react-native";
import { useState } from "react";



export function Account({navigation}: any) {

    return(
        <View className="flex-1 items-center justify-center bg-white/30 rounded-3xl p-6 shadow-lg border border-gray-800">
            <Text className="text-2xl font-bold text-black">Account Screen</Text>
        </View>
    )
}
