import React, {useState, useEffect} from 'react';
import {View, ScrollView, StyleSheet, Text, Dimensions} from 'react-native';
import {LineChart} from 'react-native-chart-kit';
import {WebSocketService} from '../services/websocketService';
import {MarketData} from '../types';
import { BINANCE_WS_URL } from '../utils/constants';
const {width} = Dimensions.get('window');

export const MarketScreen: React.FC = () => {
  const [marketData, setMarketData] = useState<MarketData | null>(null);
  const [connected, setConnected] = useState(false);
  const [wsService] = useState(() => new WebSocketService(BINANCE_WS_URL));
  const [priceHistory, setPriceHistory] = useState<number[]>([]);
  const [tradeHistory, setTradeHistory] = useState<MarketData[]>([]);

  useEffect(() => {
    wsService.onMessage((data: MarketData) => {
      setMarketData(data);
      setConnected(true);

      // Update price history for chart (keep last 20 points)
      setPriceHistory(prev => {
        const newHistory = [...prev, parseFloat(data.price)];
        return newHistory.slice(-20);
      });

      // Update trade history (keep last 50 trades)
      setTradeHistory(prev => {
        const newHistory = [data, ...prev];
        return newHistory.slice(0, 50);
      });
    });

    wsService.onError(() => {
      setConnected(false);
    });

    wsService.connect();

    return () => {
      wsService.disconnect();
    };
  }, [wsService]);

  const chartData = {
    labels: [],
    datasets: [
      {
        data: priceHistory.length > 0 ? priceHistory : [0],
        color: () => '#5B5FCF',
        strokeWidth: 2,
      },
    ],
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.chartContainer}>
        {priceHistory.length > 1 ? (
          <LineChart
            data={chartData}
            width={width - 32}
            height={220}
            chartConfig={{
              backgroundColor: '#F5F5FF',
              backgroundGradientFrom: '#F5F5FF',
              backgroundGradientTo: '#F5F5FF',
              decimalPlaces: 2,
              color: (opacity = 1) => `rgba(91, 95, 207, ${opacity})`,
              labelColor: (opacity = 1) => `rgba(0, 0, 0, ${opacity})`,
              style: {
                borderRadius: 16,
              },
              propsForDots: {
                r: '0',
              },
              propsForBackgroundLines: {
                strokeDasharray: '',
                stroke: '#E0E0E0',
                strokeWidth: 1,
              },
            }}
            bezier
            style={styles.chart}
            withDots={false}
            withInnerLines={true}
            withOuterLines={false}
            withVerticalLabels={false}
            withHorizontalLabels={true}
          />
        ) : (
          <View style={styles.loadingChart}>
            <Text style={styles.loadingText}>
              {connected ? 'Loading chart data...' : 'Connecting...'}
            </Text>
          </View>
        )}
      </View>

      <View style={styles.tradeListContainer}>
        {tradeHistory.length > 0 ? (
          tradeHistory.map((trade, index) => {
            const price = parseFloat(trade.price);
            const bidPrice = (price - 0.00005).toFixed(5);
            const askPrice = (price + 0.00005).toFixed(5);
            
            return (
              <View key={`${trade.timestamp}-${index}`} style={styles.tradeRow}>
                <Text style={styles.tradeText}>
                  {trade.symbol.toLowerCase()} | {price.toFixed(5)} | {bidPrice} | {askPrice}
                </Text>
              </View>
            );
          })
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>
              {connected ? 'Waiting for trade data...' : 'Connecting to market...'}
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  chartContainer: {
    padding: 16,
    backgroundColor: '#F5F5FF',
  },
  chart: {
    borderRadius: 16,
  },
  loadingChart: {
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5FF',
    borderRadius: 16,
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
  },
  tradeListContainer: {
    backgroundColor: '#F5F5F5',
    paddingVertical: 10,
  },
  tradeRow: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  tradeText: {
    fontSize: 14,
    color: '#333',
    fontFamily: 'monospace',
  },
  emptyState: {
    padding: 30,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 14,
    color: '#666',
  },
});

