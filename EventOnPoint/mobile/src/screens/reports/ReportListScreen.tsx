import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

interface Report {
  _id: string;
  eventId: string;
  eventTitle: string;
  eventType: string;
  eventDate: string;
  budgetSummary: {
    planned: number;
    actual: number;
    variance: number;
    percentageUsed: number;
  };
  status: string;
}

export default function ReportListScreen() {
  const [reports, setReports] = useState<Report[]>([]);
  const [loading, setLoading] = useState(true);
  const [loyaltyPoints, setLoyaltyPoints] = useState(0);

  useFocusEffect(
    React.useCallback(() => {
      fetchReports();
      fetchLoyaltyPoints();
    }, [])
  );

  const fetchReports = async () => {
    try {
      setLoading(true);
      const token = await AsyncStorage.getItem('token');
      const response = await axios.get(`${API_URL}/reports`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setReports(response.data.data);
    } catch (error) {
      console.error('Failed to fetch reports:', error);
      Alert.alert('Error', 'Failed to load reports');
    } finally {
      setLoading(false);
    }
  };

  const fetchLoyaltyPoints = async () => {
    try {
      const token = await AsyncStorage.getItem('token');
      const response = await axios.get(`${API_URL}/reports/loyalty/points`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setLoyaltyPoints(response.data.data);
    } catch (error) {
      console.error('Failed to fetch loyalty points:', error);
    }
  };

  const renderReport = ({ item }: { item: Report }) => (
    <TouchableOpacity style={styles.reportCard}>
      <View style={styles.cardHeader}>
        <View>
          <Text style={styles.eventTitle}>{item.eventTitle}</Text>
          <Text style={styles.eventType}>{item.eventType}</Text>
        </View>
        <View
          style={[
            styles.statusBadge,
            {
              backgroundColor:
                item.status === 'submitted' ? '#d1fae5' : '#dbeafe',
            },
          ]}
        >
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>

      <View style={styles.budgetRow}>
        <View style={styles.budgetItem}>
          <Text style={styles.budgetLabel}>Planned</Text>
          <Text style={styles.budgetValue}>₦{item.budgetSummary.planned}</Text>
        </View>
        <View style={styles.budgetItem}>
          <Text style={styles.budgetLabel}>Actual</Text>
          <Text style={[styles.budgetValue, { color: '#059669' }]}>
            ₦{item.budgetSummary.actual}
          </Text>
        </View>
        <View style={styles.budgetItem}>
          <Text style={styles.budgetLabel}>Usage</Text>
          <Text style={styles.budgetValue}>
            {item.budgetSummary.percentageUsed.toFixed(1)}%
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Event Reports</Text>

      <View style={styles.loyaltyCard}>
        <Text style={styles.loyaltyLabel}>Loyalty Points</Text>
        <Text style={styles.loyaltyValue}>{loyaltyPoints}</Text>
      </View>

      {loading ? (
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color="#0066cc" />
        </View>
      ) : reports.length === 0 ? (
        <View style={styles.centerContainer}>
          <Text style={styles.emptyText}>
            No reports yet. Complete an event to generate a report.
          </Text>
        </View>
      ) : (
        <FlatList
          data={reports}
          renderItem={renderReport}
          keyExtractor={(item) => item._id}
          contentContainerStyle={styles.listContainer}
        />
      )}
    </View>
  );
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
  header: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  loyaltyCard: {
    backgroundColor: 'linear-gradient(135deg, #a78bfa 0%, #ec4899 100%)',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  loyaltyLabel: {
    fontSize: 14,
    color: 'white',
    opacity: 0.9,
  },
  loyaltyValue: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 4,
  },
  listContainer: {
    gap: 12,
  },
  reportCard: {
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
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  eventTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  eventType: {
    fontSize: 14,
    color: '#6b7280',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#374151',
  },
  budgetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  budgetItem: {
    flex: 1,
  },
  budgetLabel: {
    fontSize: 12,
    color: '#6b7280',
    marginBottom: 4,
  },
  budgetValue: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  emptyText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
});
