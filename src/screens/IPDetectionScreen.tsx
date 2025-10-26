import React, {useState, useEffect, useCallback} from 'react';
import {
  View,
  ScrollView,
  StyleSheet,
  Text,
  Alert,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import {fetchCurrentIp, getCurrentIP, getIPInfo} from '../services/ipService';
import {ImageItem} from '../types';
import {ImageSlider} from '../components';
import {SLIDER_IMAGES} from '../utils/constants';
import {useNavigation} from '@react-navigation/native';
import {BottomTabNavigationProp} from '@react-navigation/bottom-tabs';
import {BottomTabParamList} from '../types';
import {useAppDispatch, useAppSelector} from '../redux/hooks';
import {clearIpData, setIpData, setSelectedImage} from '../redux';

type IPDetectionScreenNavigationProp = BottomTabNavigationProp<
  BottomTabParamList,
  'Dashboard'
>;

export const IPDetectionScreen: React.FC = () => {
  const navigation = useNavigation<IPDetectionScreenNavigationProp>();
  const dispatch = useAppDispatch();
  const {ipData, profileIpData} = useAppSelector(state => state.ipData);
  const [inputIp, setInputIp] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!profileIpData)
          dispatch(fetchCurrentIp());
  }, []);

  const fetchCurrentIP = async () => {
    try {
      setLoading(true);
      const data = await getCurrentIP();
      dispatch(setIpData(data));
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch current IP address');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleIPSubmit = async () => {
    if (!inputIp.trim()) {
      Alert.alert('Error', 'Please enter an IP address');
      return;
    }

    try {
      setLoading(true);
      const data = await getIPInfo(inputIp.trim());
      dispatch(setIpData(data));
      if (!data.success) {
        Alert.alert('Error', 'Invalid IP address or unable to fetch data');
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to fetch IP information');
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const handleImagePress = useCallback((image: ImageItem) => {
    dispatch(setSelectedImage(image));
    navigation.navigate('Details');
  }, [navigation, dispatch]);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* IP Tracker Section */}
      <View style={styles.ipTrackerSection}>
        <Text style={styles.ipTrackerTitle}>IP Tracker</Text>
        <View style={styles.searchContainer}>
          <TextInput
            style={styles.searchInput}
            value={inputIp}
            onChangeText={(val)=>{
              setInputIp(val)
              if(val === ''){
                dispatch(clearIpData());
                dispatch(setIpData(profileIpData));
              }
            }}
            placeholder="Search for any IP address"
            placeholderTextColor="#999"
            keyboardType="numeric"
          />
          <TouchableOpacity 
            style={styles.searchButton} 
            onPress={handleIPSubmit}
            disabled={loading}>
            <Text style={styles.searchButtonText}>{'>'}</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* IP Information Table */}
      {ipData && ipData.success && (
        <View style={styles.ipInfoTable}>
          <View style={styles.tableHeader}>
            <Text style={styles.tableHeaderText}>IP Address</Text>
            <Text style={styles.tableHeaderText}>Location</Text>
            <Text style={styles.tableHeaderText}>Timezone</Text>
            <Text style={styles.tableHeaderText}>ISP</Text>
          </View>
          <View style={styles.tableRow}>
            <Text style={styles.tableCell}>{ipData.ip}</Text>
            <Text style={styles.tableCell}>
              {ipData.city}, {ipData.country_code}, {ipData.postal || '00-000'}
            </Text>
            <Text style={styles.tableCell}>
              {ipData.timezone?.utc || 'N/A'}
            </Text>
            <Text style={styles.tableCell}>
              {ipData.connection?.isp || 'N/A'}
            </Text>
          </View>
        </View>
      )}

      {/* Loading State */}
      {loading && (
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      )}

      {/* Image Gallery */}
      <View style={styles.gallerySection}>
        <ImageSlider images={SLIDER_IMAGES} onImagePress={handleImagePress} />
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  ipTrackerSection: {
    backgroundColor: '#4A5FBF',
    paddingVertical: 40,
    paddingHorizontal: 20,
    alignItems: 'center',
  },
  ipTrackerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 30,
  },
  searchContainer: {
    flexDirection: 'row',
    width: '100%',
    maxWidth: 400,
  },
  searchInput: {
    flex: 1,
    height: 50,
    backgroundColor: '#fff',
    borderTopLeftRadius: 8,
    borderBottomLeftRadius: 8,
    paddingHorizontal: 20,
    fontSize: 16,
    color: '#333',
  },
  searchButton: {
    width: 50,
    height: 50,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
    borderTopRightRadius: 8,
    borderBottomRightRadius: 8,
  },
  searchButtonText: {
    color: '#fff',
    fontSize: 24,
    fontWeight: 'bold',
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
  loadingContainer: {
    padding: 20,
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#666',
  },
  gallerySection: {
    marginTop: 20,
    paddingBottom: 30,
  },
});

