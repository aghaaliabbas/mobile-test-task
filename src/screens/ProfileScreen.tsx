import React, { useEffect } from 'react';
import { View, ScrollView, StyleSheet, Text, Image } from 'react-native';
import { useAppSelector } from '../redux/hooks';
import { SLIDER_IMAGES } from '../utils/constants';
import { useDispatch } from 'react-redux';
import { fetchCurrentIp } from '../services/ipService';

export const ProfileScreen: React.FC = () => {
  const { profileIpData } = useAppSelector(state => state.ipData);
  const dispatch = useDispatch();

  useEffect(() => {
    if (!profileIpData)
      dispatch(fetchCurrentIp());
  }, [])

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Selected Image */}

      <View style={styles.imageContainer}>
        <Image
          source={{ uri: SLIDER_IMAGES[0].uri }}
          style={styles.image}
          resizeMode="cover"
        />
      </View>

      {/* IP Information Table */}
      {profileIpData && profileIpData.success ? (
        <View style={styles.ipInfoTable}>
          <View style={styles.tableHeader}>
            <Text style={styles.tableHeaderText}>IP Address</Text>
            <Text style={styles.tableHeaderText}>Location</Text>
            <Text style={styles.tableHeaderText}>Timezone</Text>
            <Text style={styles.tableHeaderText}>ISP</Text>
          </View>
          <View style={styles.tableRow}>
            <Text style={styles.tableCell}>{profileIpData.ip}</Text>
            <Text style={styles.tableCell}>
              {profileIpData.city}, {profileIpData.country_code}, {profileIpData.postal || '00-000'}
            </Text>
            <Text style={styles.tableCell}>
              {profileIpData.timezone?.utc || 'N/A'}
            </Text>
            <Text style={styles.tableCell}>
              {profileIpData.connection?.isp || 'N/A'}
            </Text>
          </View>
        </View>
      ) : (
        <View style={styles.noDataContainer}>
          <Text style={styles.noDataText}>
            No IP data available. Please check your connection on the Dashboard.
          </Text>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  imageContainer: {
    width: '100%',
    height: 300,
    backgroundColor: '#f0f0f0',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  placeholderContainer: {
    width: '100%',
    height: 300,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  placeholderText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
  ipInfoTable: {
    backgroundColor: '#000',
    paddingVertical: 20,
    paddingHorizontal: 10,
  },
  tableHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  tableHeaderText: {
    flex: 1,
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
    textAlign: 'center',
  },
  tableRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  tableCell: {
    flex: 1,
    fontSize: 12,
    color: '#fff',
    textAlign: 'center',
  },
  noDataContainer: {
    backgroundColor: '#000',
    padding: 30,
    alignItems: 'center',
  },
  noDataText: {
    fontSize: 14,
    color: '#fff',
    textAlign: 'center',
  },
});

