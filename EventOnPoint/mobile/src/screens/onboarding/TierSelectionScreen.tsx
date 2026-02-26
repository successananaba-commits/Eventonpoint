import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const TIERS = {
  Bronze: {
    description: 'Perfect for intimate gatherings and small celebrations',
    maxGuests: 100,
    maxBudget: 500000,
    features: ['Up to 100 guests', 'Basic vendor access', 'Email support'],
  },
  Silver: {
    description: 'Ideal for medium-sized events with professional coordination',
    maxGuests: 500,
    maxBudget: 2000000,
    features: ['Up to 500 guests', 'Extended vendors', 'Priority support'],
  },
  Gold: {
    description: 'Premium tier for large-scale events with dedicated support',
    maxGuests: 2000,
    maxBudget: 10000000,
    features: ['Unlimited guests', 'Full marketplace', '24/7 support'],
  },
};

export default function TierSelectionScreen({ navigation }: any) {
  const [selectedTier, setSelectedTier] = useState('Bronze');
  const [loading, setLoading] = useState(false);

  const handleTierSelect = async (tier: string) => {
    setLoading(true);
    try {
      const token = await AsyncStorage.getItem('token');
      await axios.patch(
        `${API_URL}/users/tier`,
        { tier },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      navigation.navigate('EventDetails');
    } catch (error) {
      Alert.alert('Error', 'Failed to update tier');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Choose Your Tier</Text>
        <Text style={styles.subtitle}>Select the tier that best fits your event needs</Text>
      </View>

      {Object.entries(TIERS).map(([tier, info]: any) => (
        <TouchableOpacity
          key={tier}
          style={[
            styles.tierCard,
            selectedTier === tier && styles.tierCardSelected,
          ]}
          onPress={() => setSelectedTier(tier)}
          disabled={loading}
        >
          <View style={styles.tierHeader}>
            <Text style={styles.tierName}>{tier}</Text>
            {selectedTier === tier && <Text style={styles.checkmark}>✓</Text>}
          </View>

          <Text style={styles.tierDescription}>{info.description}</Text>

          <View style={styles.tierFeatures}>
            <Text style={styles.tierInfo}>👥 Up to {info.maxGuests} guests</Text>
            <Text style={styles.tierInfo}>💰 Budget: ₦{info.maxBudget.toLocaleString()}</Text>
          </View>

          <View style={styles.featuresContainer}>
            {info.features.map((feature: string, idx: number) => (
              <Text key={idx} style={styles.feature}>✓ {feature}</Text>
            ))}
          </View>

          {selectedTier === tier && (
            <TouchableOpacity
              style={styles.selectButton}
              onPress={() => handleTierSelect(tier)}
              disabled={loading}
            >
              <Text style={styles.selectButtonText}>
                {loading ? 'Selecting...' : 'Confirm Selection'}
              </Text>
            </TouchableOpacity>
          )}
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    padding: 16,
  },
  header: {
    marginBottom: 24,
    marginTop: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#6b7280',
  },
  tierCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    borderWidth: 2,
    borderColor: '#e5e7eb',
  },
  tierCardSelected: {
    borderColor: '#6366f1',
    backgroundColor: '#f8f9ff',
  },
  tierHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  tierName: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  checkmark: {
    fontSize: 24,
    color: '#6366f1',
  },
  tierDescription: {
    fontSize: 13,
    color: '#6b7280',
    marginBottom: 12,
  },
  tierFeatures: {
    marginBottom: 12,
  },
  tierInfo: {
    fontSize: 12,
    color: '#4b5563',
    marginBottom: 4,
  },
  featuresContainer: {
    marginBottom: 12,
  },
  feature: {
    fontSize: 12,
    color: '#4b5563',
    marginBottom: 4,
  },
  selectButton: {
    backgroundColor: '#6366f1',
    paddingVertical: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  selectButtonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
});
