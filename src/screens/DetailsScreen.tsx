import React from 'react';
import {View, ScrollView, StyleSheet, Text, Image} from 'react-native';
import {IPInfoCard} from '../components';
import {useAppSelector} from '../redux/hooks';

export const DetailsScreen: React.FC = () => {
  const {ipData, selectedImage} = useAppSelector(state => state.ipData);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.content}>
        <Text style={styles.title}>Details</Text>
        <Text style={styles.subtitle}>
          View your selected image and IP information
        </Text>

        {selectedImage ? (
          <View style={styles.imageSection}>
            <Text style={styles.sectionTitle}>Selected Image</Text>
            <View style={styles.imageContainer}>
              <Image
                source={{uri: selectedImage.uri}}
                style={styles.image}
                resizeMode="cover"
              />
              <View style={styles.imageTitleContainer}>
                <Text style={styles.imageTitle}>{selectedImage.title}</Text>
              </View>
            </View>
          </View>
        ) : (
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyText}>
              No image selected. Please select an image from the IP Detection screen.
            </Text>
          </View>
        )}

        <View style={styles.ipSection}>
          <Text style={styles.sectionTitle}>IP Information</Text>
          {ipData ? (
            <IPInfoCard ipData={ipData} />
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>
                No IP data available. Please check your connection on the IP Detection screen.
              </Text>
            </View>
          )}
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#666',
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  imageSection: {
    marginBottom: 24,
  },
  imageContainer: {
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: '100%',
    height: 250,
  },
  imageTitleContainer: {
    padding: 16,
    backgroundColor: '#fff',
  },
  imageTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  ipSection: {
    marginTop: 8,
  },
  emptyContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  emptyText: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
});

