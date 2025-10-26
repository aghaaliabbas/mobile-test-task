import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {IPData} from '../types';

interface IPInfoCardProps {
  ipData: IPData | null;
  loading?: boolean;
}

export const IPInfoCard: React.FC<IPInfoCardProps> = ({ipData, loading}) => {
  if (loading) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  if (!ipData) {
    return null;
  }

  if (!ipData.success) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Invalid IP address or unable to fetch data</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>IP Information</Text>
      
      <View style={styles.row}>
        <Text style={styles.label}>IP Address:</Text>
        <Text style={styles.value}>{ipData.ip}</Text>
      </View>

      {ipData.connection?.isp && (
        <View style={styles.row}>
          <Text style={styles.label}>ISP Provider:</Text>
          <Text style={styles.value}>{ipData.connection.isp}</Text>
        </View>
      )}

      {ipData.connection?.org && (
        <View style={styles.row}>
          <Text style={styles.label}>Organization:</Text>
          <Text style={styles.value}>{ipData.connection.org}</Text>
        </View>
      )}

      {ipData.country && (
        <View style={styles.row}>
          <Text style={styles.label}>Country:</Text>
          <Text style={styles.value}>
            {ipData.flag?.emoji} {ipData.country}
          </Text>
        </View>
      )}

      {ipData.city && (
        <View style={styles.row}>
          <Text style={styles.label}>City:</Text>
          <Text style={styles.value}>{ipData.city}</Text>
        </View>
      )}

      {ipData.region && (
        <View style={styles.row}>
          <Text style={styles.label}>Region:</Text>
          <Text style={styles.value}>{ipData.region}</Text>
        </View>
      )}

      {ipData.latitude && ipData.longitude && (
        <View style={styles.row}>
          <Text style={styles.label}>Location:</Text>
          <Text style={styles.value}>
            {ipData.latitude.toFixed(4)}, {ipData.longitude.toFixed(4)}
          </Text>
        </View>
      )}

      {ipData.timezone?.id && (
        <View style={styles.row}>
          <Text style={styles.label}>Timezone:</Text>
          <Text style={styles.value}>{ipData.timezone.id}</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  row: {
    flexDirection: 'row',
    marginBottom: 12,
    flexWrap: 'wrap',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    width: 120,
  },
  value: {
    flex: 1,
    fontSize: 14,
    color: '#333',
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  errorText: {
    fontSize: 14,
    color: '#ff3b30',
    textAlign: 'center',
  },
});


