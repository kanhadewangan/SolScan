import React, { useEffect, useState } from "react";
import { View, Text, ScrollView, ActivityIndicator } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import axios from "axios";
import { BarChart, LineChart } from "react-native-gifted-charts";

export function TokenInfo({ route }: { route: any }) {
    const symbol = route.params?.name;
  const [tokenData, setTokenData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  console.log("Fetching data for symbol:", symbol);
  useEffect(() => {
    const fetchTokenData = async () => {
      setLoading(true);
      try {
        const chartData= [];
        const res = await axios.get(
          `https://api.freecryptoapi.com/v1/getData?symbol=${symbol}`,
          {
            headers: {
              Authorization: `Bearer apf7lua9vhotbegbw9ct`,
              "Content-Type": "application/json",
            },
          }
        );
        const data = res.data.symbols ? res.data.symbols[0] : res.data;
        console.log("Received data:", data);
        setTokenData(data);
        if (data && data.price_history) {
          const chartPoints = data.price_history.map((point: any) => ({
            value: point.price,
            label: new Date(point.timestamp * 1000).toLocaleTimeString(),
          }));

        }
      } catch (err) {
        setTokenData(null);
      }
      setLoading(false);
    };
    fetchTokenData();


  }, [symbol]);

  return (
    <LinearGradient
      colors={["#43cea2", "#185a9d", "#2A7B9B"]}
      style={{ flex: 1, minHeight: "100%" }}
      start={{ x: 0.5, y: 0.5 }}
      end={{ x: 1, y: 1 }}
      locations={[0, 0.7, 1]}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          alignItems: "center",
          justifyContent: "center",
          padding: 24,
        }}
      >
        <Text className="text-3xl font-bold text-white mb-6 tracking-wide drop-shadow-lg">
          Token Info for {symbol}
        </Text>
        {loading ? (
          <ActivityIndicator size="large" color="#fff" className="mt-8" />
        ) : tokenData ? (
          <View className="bg-white/80 rounded-2xl p-6 w-80 shadow-lg mb-6">
            <Text className="text-base text-cyan-800 font-semibold mt-2">Name:</Text>
            <Text className="text-lg text-gray-900 mb-1">{tokenData.name || tokenData.symbol}</Text>
            <Text className="text-base text-cyan-800 font-semibold mt-2">Symbol:</Text>
            <Text className="text-lg text-gray-900 mb-1">{tokenData.symbol}</Text>
            <Text className="text-base text-cyan-800 font-semibold mt-2">Price:</Text>
            <Text className="text-lg text-gray-900 mb-1">${tokenData.last}</Text>
            <Text className="text-base text-cyan-800 font-semibold mt-2">Highest:</Text>
            <Text className="text-lg text-gray-900 mb-1">${tokenData.highest}</Text>
            <Text className="text-base text-cyan-800 font-semibold mt-2">Lowest:</Text>
            <Text className="text-lg text-gray-900 mb-1">${tokenData.lowest}</Text>
            <Text className="text-base text-cyan-800 font-semibold mt-2">Change:</Text>
            <Text className="text-lg text-gray-900 mb-1">{tokenData.daily_change_percentage}%</Text>
            <Text className="text-base text-cyan-800 font-semibold mt-2">
              {tokenData.market_cap ? "Market Cap:" : "Source Exchange:"}
            </Text>
            <Text className="text-lg text-gray-900 mb-1">
              {tokenData.market_cap ? `$${tokenData.market_cap}` : tokenData.source_exchange}
            </Text>
          </View>
        ) : (
          <Text className="text-white text-lg mt-5">Failed to load data.</Text>
        )}
          <View style={{ backgroundColor: "white", borderRadius: 16, padding: 12, marginBottom: 24 }}>
            <Text style={{ color: "#185a9d", fontWeight: "bold", marginBottom: 8 }}>Price Trend</Text>
            <BarChart
              initialSpacing={0}
              data={[
                { value: 100, label: "1h" },
                { value: 105, label: "2h" },
                { value: 102, label: "3h" },
                { value: 110, label: "4h" },
                { value: 108, label: "5h" },
                { value: 115, label: "6h" },
                { value: 112, label: "7h" },
                { value: 120, label: "8h" },
                { value: 118, label: "9h" },
                { value: 125, label: "10h" },

              ]}
              width={300}
              height={200}
              
              color="#fafafa"
              
              yAxisColor="#185a9d"
              xAxisColor="#185a9d"
              yAxisTextStyle={{ color: "#185a9d" }}
              xAxisLabelTextStyle={{ color: "#185a9d" }}
              noOfSections={4}
              isAnimated
            />
          </View>
        
      </ScrollView>
    </LinearGradient>
  );
}