import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
  Modal,
  TextInput,
} from 'react-native';
import { useRoute } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

interface Vendor {
  _id: string;
  name: string;
  email: string;
  phone: string;
  category: string;
  tier: string[];
  rating: number;
  description: string;
  priceRange: { min: number; max: number };
  responseTime: number;
  completionRate: number;
  reviews: Array<{ rating: number; comment: string }>;
}

export default function VendorDetailScreen() {
  const route = useRoute();
  const { vendorId } = route.params as { vendorId: string };
  const [vendor, setVendor] = useState<Vendor | null>(null);
  const [loading, setLoading] = useState(true);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [events, setEvents] = useState<any[]>([]);
  const [selectedEvent, setSelectedEvent] = useState('');
  const [cost, setCost] = useState('');
  const [bookedDate, setBookedDate] = useState('');

  useEffect(() => {
    fetchVendor();
    fetchEvents();
  }, []);

  const fetchVendor = async () => {
    try {
      setLoading(true);
      const token = await AsyncStorage.getItem('token');
      const response = await axios.get(`${API_URL}/vendors/${vendorId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setVendor(response.data.data);
    } catch (error) {
      console.error('Failed to fetch vendor:', error);
      Alert.alert('Error', 'Failed to load vendor details');
    } finally {
      setLoading(false);
    }
  };

  const fetchEvents = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const response = await axios.get(`${API_URL}/events`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEvents(response.data.data);
    } catch (error) {
      console.error('Failed to fetch events:', error);
    }
  };

  const handleBooking = async () => {
    if (!selectedEvent || !cost || !bookedDate) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    try {
      const token = await AsyncStorage.getItem('token');
      await axios.post(
        `${API_URL}/bookings`,
        {
          eventId: selectedEvent,
          vendorId,
          bookedDate,
          cost: parseFloat(cost),
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      Alert.alert('Success', 'Booking request sent!');
      setShowBookingModal(false);
      setCost('');
      setBookedDate('');
      setSelectedEvent('');
    } catch (error) {
      console.error('Failed to create booking:', error);
      Alert.alert('Error', 'Failed to create booking');
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#0066cc" />
      </View>
    );
  }

  if (!vendor) {
    return (
      <View style={styles.centerContainer}>
        <Text>Vendor not found</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.vendorName}>{vendor.name}</Text>
        <Text style={styles.category}>{vendor.category}</Text>
        <View style={styles.ratingContainer}>
          <Text style={styles.stars}>
            {'⭐'.repeat(Math.round(vendor.rating))}
          </Text>
          <Text style={styles.rating}>{vendor.rating.toFixed(1)}</Text>
        </View>
      </View>

      {/* Contact Info */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Contact Information</Text>
        <Text style={styles.sectionText}>Email: {vendor.email}</Text>
        <Text style={styles.sectionText}>Phone: {vendor.phone}</Text>
      </View>

      {/* Details */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Details</Text>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Response Time</Text>
          <Text style={styles.detailValue}>{vendor.responseTime} hours</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Completion Rate</Text>
          <Text style={styles.detailValue}>{vendor.completionRate}%</Text>
        </View>
        <View style={styles.detailRow}>
          <Text style={styles.detailLabel}>Price Range</Text>
          <Text style={styles.detailValue}>
            ₦{vendor.priceRange.min} - ₦{vendor.priceRange.max}
          </Text>
        </View>
      </View>

      {/* About */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        <Text style={styles.description}>{vendor.description}</Text>
      </View>

      {/* Tiers */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Available Tiers</Text>
        <View style={styles.tiersContainer}>
          {vendor.tier.map((t) => (
            <View key={t} style={styles.tierBadge}>
              <Text style={styles.tierText}>{t}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Reviews */}
      {vendor.reviews && vendor.reviews.length > 0 && (
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Customer Reviews</Text>
          {vendor.reviews.map((review, index) => (
            <View key={index} style={styles.reviewItem}>
              <Text style={styles.reviewStars}>
                {'⭐'.repeat(review.rating)}
              </Text>
              <Text style={styles.reviewComment}>{review.comment}</Text>
            </View>
          ))}
        </View>
      )}

      {/* Booking Button */}
      <TouchableOpacity
        style={styles.bookButton}
        onPress={() => setShowBookingModal(true)}
      >
        <Text style={styles.bookButtonText}>Request Booking</Text>
      </TouchableOpacity>

      {/* Booking Modal */}
      <Modal
        visible={showBookingModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowBookingModal(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Request Booking</Text>

            <Text style={styles.label}>Select Event</Text>
            <View style={styles.pickerContainer}>
              {events.map((event) => (
                <TouchableOpacity
                  key={event._id}
                  style={[
                    styles.pickerOption,
                    selectedEvent === event._id &&
                      styles.pickerOptionSelected,
                  ]}
                  onPress={() => setSelectedEvent(event._id)}
                >
                  <Text
                    style={[
                      styles.pickerOptionText,
                      selectedEvent === event._id &&
                        styles.pickerOptionTextSelected,
                    ]}
                  >
                    {event.title}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={styles.label}>Booking Date</Text>
            <TextInput
              style={styles.input}
              placeholder="YYYY-MM-DD HH:MM"
              value={bookedDate}
              onChangeText={setBookedDate}
            />

            <Text style={styles.label}>Estimated Cost</Text>
            <TextInput
              style={styles.input}
              placeholder="Amount in Naira"
              value={cost}
              onChangeText={setCost}
              keyboardType="decimal-pad"
            />

            <View style={styles.modalButtonContainer}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setShowBookingModal(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.submitButton]}
                onPress={handleBooking}
              >
                <Text style={styles.submitButtonText}>Send Request</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    backgroundColor: 'white',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  vendorName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  category: {
    fontSize: 16,
    color: '#6b7280',
    marginBottom: 8,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stars: {
    fontSize: 18,
  },
  rating: {
    fontSize: 16,
    fontWeight: '600',
  },
  section: {
    backgroundColor: 'white',
    margin: 12,
    padding: 16,
    borderRadius: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  sectionText: {
    fontSize: 14,
    color: '#374151',
    marginBottom: 8,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  detailLabel: {
    fontSize: 14,
    color: '#6b7280',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '600',
  },
  description: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
  },
  tiersContainer: {
    flexDirection: 'row',
    gap: 8,
    flexWrap: 'wrap',
  },
  tierBadge: {
    backgroundColor: '#dbeafe',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  tierText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#0066cc',
  },
  reviewItem: {
    marginBottom: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  reviewStars: {
    fontSize: 16,
    marginBottom: 4,
  },
  reviewComment: {
    fontSize: 14,
    color: '#374151',
  },
  bookButton: {
    backgroundColor: '#0066cc',
    margin: 12,
    paddingVertical: 14,
    borderRadius: 8,
  },
  bookButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: 'white',
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
    padding: 20,
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 12,
  },
  pickerContainer: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    maxHeight: 150,
  },
  pickerOption: {
    paddingVertical: 12,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  pickerOptionSelected: {
    backgroundColor: '#dbeafe',
  },
  pickerOptionText: {
    fontSize: 14,
    color: '#374151',
  },
  pickerOptionTextSelected: {
    color: '#0066cc',
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: '#e5e7eb',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
  },
  modalButtonContainer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 20,
  },
  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
  },
  cancelButton: {
    borderWidth: 2,
    borderColor: '#e5e7eb',
  },
  cancelButtonText: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
  },
  submitButton: {
    backgroundColor: '#0066cc',
  },
  submitButtonText: {
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
    color: 'white',
  },
});
