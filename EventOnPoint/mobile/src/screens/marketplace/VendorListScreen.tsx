import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  TextInput,
  Alert,
} from 'react-native';
import { useNavigation, useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

interface Vendor {
  _id: string;
  name: string;
  category: string;
  tier: string[];
  rating: number;
  priceRange: { min: number; max: number };
  description: string;
}

export default function VendorListScreen() {
  const navigation = useNavigation();
  const [vendors, setVendors] = useState<Vendor[]>([]);
  const [filteredVendors, setFilteredVendors] = useState<Vendor[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedTier, setSelectedTier] = useState('');

  useFocusEffect(
    React.useCallback(() => {
      fetchVendors();
    }, [])
  );

  const fetchVendors = async () => {
    try {
      setLoading(true);
      const token = await AsyncStorage.getItem('token');
      const response = await axios.get(`${API_URL}/vendors`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setVendors(response.data.data);
      setFilteredVendors(response.data.data);
    } catch (error) {
      console.error('Failed to fetch vendors:', error);
      Alert.alert('Error', 'Failed to load vendors. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = (text: string) => {
    setSearchText(text);
    filterVendors(text, selectedCategory, selectedTier);
  };

  const filterVendors = (search: string, category: string, tier: string) => {
    let filtered = vendors;

    if (search) {
      filtered = filtered.filter((v) =>
        v.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (category) {
      filtered = filtered.filter((v) => v.category === category);
    }

    if (tier) {
      filtered = filtered.filter((v) => v.tier.includes(tier));
    }

    setFilteredVendors(filtered);
  };

  const categories = ['MC', 'Hall', 'Catering', 'Décor', 'Security', 'Photography', 'Music', 'Transportation'];
  const tiers = ['Bronze', 'Silver', 'Gold'];

  const renderVendor = ({ item }: { item: Vendor }) => (
    <TouchableOpacity
      style={styles.vendorCard}
      onPress={() =>
        navigation.navigate('VendorDetail', { vendorId: item._id })
      }
    >
      <Text style={styles.vendorName}>{item.name}</Text>
      <Text style={styles.vendorCategory}>{item.category}</Text>
      <View style={styles.ratingContainer}>
        <Text style={styles.stars}>{'⭐'.repeat(Math.round(item.rating))}</Text>
      </View>
      <Text style={styles.priceRange}>
        ₦{item.priceRange.min} - ₦{item.priceRange.max}
      </Text>
      <View style={styles.tiersContainer}>
        {item.tier.map((t) => (
          <View key={t} style={[styles.tierBadge, getTierStyle(t)]}>
            <Text style={styles.tierText}>{t}</Text>
          </View>
        ))}
      </View>
    </TouchableOpacity>
  );

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#0066cc" />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Vendor Marketplace</Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Search vendors..."
        value={searchText}
        onChangeText={handleSearch}
      />

      <View style={styles.filterContainer}>
        <View style={styles.filterScroll}>
          <TouchableOpacity
            style={[
              styles.filterButton,
              !selectedCategory && styles.filterButtonActive,
            ]}
            onPress={() => {
              setSelectedCategory('');
              filterVendors(searchText, '', selectedTier);
            }}
          >
            <Text
              style={[
                styles.filterButtonText,
                !selectedCategory && styles.filterButtonTextActive,
              ]}
            >
              All
            </Text>
          </TouchableOpacity>

          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[
                styles.filterButton,
                selectedCategory === cat && styles.filterButtonActive,
              ]}
              onPress={() => {
                setSelectedCategory(cat);
                filterVendors(searchText, cat, selectedTier);
              }}
            >
              <Text
                style={[
                  styles.filterButtonText,
                  selectedCategory === cat &&
                    styles.filterButtonTextActive,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {filteredVendors.length === 0 ? (
        <View style={styles.centerContainer}>
          <Text style={styles.emptyText}>No vendors found</Text>
        </View>
      ) : (
        <FlatList
          data={filteredVendors}
          renderItem={renderVendor}
          keyExtractor={(item) => item._id}
          contentContainerStyle={styles.listContainer}
        />
      )}
    </View>
  );
}

function getTierStyle(tier: string) {
  switch (tier) {
    case 'Bronze':
      return { backgroundColor: '#fcd34d', borderColor: '#d97706' };
    case 'Silver':
      return { backgroundColor: '#e5e7eb', borderColor: '#9ca3af' };
    case 'Gold':
      return { backgroundColor: '#fef3c7', borderColor: '#f59e0b' };
    default:
      return {};
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
    padding: 16,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  searchInput: {
    backgroundColor: 'white',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  filterContainer: {
    marginBottom: 12,
  },
  filterScroll: {
    flexDirection: 'row',
    gap: 8,
  },
  filterButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    backgroundColor: '#e5e7eb',
  },
  filterButtonActive: {
    backgroundColor: '#0066cc',
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  filterButtonTextActive: {
    color: 'white',
  },
  listContainer: {
    gap: 12,
  },
  vendorCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  vendorName: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  vendorCategory: {
    fontSize: 14,
    color: '#6b7280',
    marginBottom: 8,
  },
  ratingContainer: {
    marginBottom: 8,
  },
  stars: {
    fontSize: 16,
  },
  priceRange: {
    fontSize: 16,
    fontWeight: '600',
    color: '#059669',
    marginBottom: 8,
  },
  tiersContainer: {
    flexDirection: 'row',
    gap: 4,
    flexWrap: 'wrap',
  },
  tierBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    borderWidth: 1,
  },
  tierText: {
    fontSize: 12,
    fontWeight: '600',
  },
  emptyText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
});
