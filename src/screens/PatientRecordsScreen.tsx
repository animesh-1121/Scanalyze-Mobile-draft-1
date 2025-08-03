import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import {
  Text,
  Card,
  Button,
  Surface,
  useTheme,
  Chip,
  Searchbar,
  FAB,
  Avatar,
  Divider,
} from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const PatientRecordsScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const theme = useTheme();

  // Mock patient data
  const patients = [
    {
      id: '1',
      name: 'John Smith',
      age: 45,
      gender: 'Male',
      patientId: 'P001',
      lastVisit: '2024-01-15',
      totalScans: 8,
      status: 'active',
      recentFindings: 'Pulmonary nodule detected',
      avatar: 'JS',
    },
    {
      id: '2',
      name: 'Sarah Johnson',
      age: 32,
      gender: 'Female',
      patientId: 'P002',
      lastVisit: '2024-01-14',
      totalScans: 5,
      status: 'active',
      recentFindings: 'Normal findings',
      avatar: 'SJ',
    },
    {
      id: '3',
      name: 'Mike Davis',
      age: 58,
      gender: 'Male',
      patientId: 'P003',
      lastVisit: '2024-01-13',
      totalScans: 12,
      status: 'active',
      recentFindings: 'Liver lesion identified',
      avatar: 'MD',
    },
    {
      id: '4',
      name: 'Emily Wilson',
      age: 28,
      gender: 'Female',
      patientId: 'P004',
      lastVisit: '2024-01-12',
      totalScans: 3,
      status: 'pending',
      recentFindings: 'Under review',
      avatar: 'EW',
    },
    {
      id: '5',
      name: 'David Brown',
      age: 67,
      gender: 'Male',
      patientId: 'P005',
      lastVisit: '2024-01-11',
      totalScans: 15,
      status: 'active',
      recentFindings: 'Herniated disc L4-L5',
      avatar: 'DB',
    },
    {
      id: '6',
      name: 'Lisa Anderson',
      age: 41,
      gender: 'Female',
      patientId: 'P006',
      lastVisit: '2024-01-10',
      totalScans: 6,
      status: 'inactive',
      recentFindings: 'Normal findings',
      avatar: 'LA',
    },
  ];

  const filters = [
    { key: 'all', label: 'All', icon: 'account-group' },
    { key: 'active', label: 'Active', icon: 'account-check' },
    { key: 'pending', label: 'Pending', icon: 'clock' },
    { key: 'inactive', label: 'Inactive', icon: 'account-off' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return theme.colors.success;
      case 'pending':
        return theme.colors.warning;
      case 'inactive':
        return theme.colors.outline;
      default:
        return theme.colors.primary;
    }
  };

  const getGenderIcon = (gender: string) => {
    return gender === 'Male' ? 'gender-male' : 'gender-female';
  };

  const filteredPatients = patients.filter(patient => {
    const matchesSearch = patient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         patient.patientId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || patient.status === selectedFilter;
    
    return matchesSearch && matchesFilter;
  });

  const renderPatientCard = (patient: any) => (
    <Card key={patient.id} style={styles.patientCard} elevation={2}>
      <Card.Content>
        <View style={styles.patientHeader}>
          <View style={styles.patientInfo}>
            <Avatar.Text 
              size={50} 
              label={patient.avatar}
              style={styles.avatar}
            />
            <View style={styles.patientDetails}>
              <Text variant="titleMedium" style={styles.patientName}>
                {patient.name}
              </Text>
              <Text variant="bodyMedium" style={styles.patientId}>
                ID: {patient.patientId}
              </Text>
              <View style={styles.patientMeta}>
                <MaterialCommunityIcons
                  name={getGenderIcon(patient.gender)}
                  size={16}
                  color={theme.colors.primary}
                />
                <Text variant="bodySmall" style={styles.patientMetaText}>
                  {patient.age} years • {patient.gender}
                </Text>
              </View>
            </View>
          </View>
          <View style={styles.patientStatus}>
            <Chip
              mode="flat"
              style={[
                styles.statusChip,
                { backgroundColor: getStatusColor(patient.status) + '20' }
              ]}
              textStyle={{ color: getStatusColor(patient.status) }}
            >
              {patient.status}
            </Chip>
          </View>
        </View>

        <Divider style={styles.divider} />

        <View style={styles.patientStats}>
          <View style={styles.statItem}>
            <MaterialCommunityIcons
              name="calendar"
              size={16}
              color={theme.colors.primary}
            />
            <Text variant="bodySmall" style={styles.statLabel}>
              Last Visit
            </Text>
            <Text variant="bodyMedium" style={styles.statValue}>
              {patient.lastVisit}
            </Text>
          </View>
          <View style={styles.statItem}>
            <MaterialCommunityIcons
              name="scan-helper"
              size={16}
              color={theme.colors.secondary}
            />
            <Text variant="bodySmall" style={styles.statLabel}>
              Total Scans
            </Text>
            <Text variant="bodyMedium" style={styles.statValue}>
              {patient.totalScans}
            </Text>
          </View>
        </View>

        <View style={styles.recentFindings}>
          <MaterialCommunityIcons
            name="magnify"
            size={16}
            color={theme.colors.primary}
          />
          <Text variant="bodyMedium" style={styles.findingsText}>
            {patient.recentFindings}
          </Text>
        </View>

        <View style={styles.patientActions}>
          <Button
            mode="outlined"
            icon="eye"
            onPress={() => {}}
            style={styles.actionButton}
            contentStyle={styles.actionButtonContent}
          >
            View Profile
          </Button>
          <Button
            mode="outlined"
            icon="file-document"
            onPress={() => {}}
            style={styles.actionButton}
            contentStyle={styles.actionButtonContent}
          >
            History
          </Button>
          <Button
            mode="outlined"
            icon="plus"
            onPress={() => {}}
            style={styles.actionButton}
            contentStyle={styles.actionButtonContent}
          >
            New Scan
          </Button>
        </View>
      </Card.Content>
    </Card>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.secondary]}
        style={styles.header}
      >
        <MaterialCommunityIcons
          name="account-group"
          size={40}
          color="white"
        />
        <Text variant="headlineSmall" style={styles.headerTitle}>
          Patient Records
        </Text>
        <Text variant="bodyMedium" style={styles.headerSubtitle}>
          Manage patient information and history
        </Text>
      </LinearGradient>

      {/* Search and Filters */}
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Search patients..."
          onChangeText={setSearchQuery}
          value={searchQuery}
          style={styles.searchbar}
        />
        
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.filterContainer}
          contentContainerStyle={styles.filterContent}
        >
          {filters.map((filter) => (
            <Button
              key={filter.key}
              mode={selectedFilter === filter.key ? 'contained' : 'outlined'}
              icon={filter.icon}
              onPress={() => setSelectedFilter(filter.key)}
              style={styles.filterButton}
              contentStyle={styles.filterButtonContent}
            >
              {filter.label}
            </Button>
          ))}
        </ScrollView>
      </View>

      {/* Patients List */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {filteredPatients.length === 0 ? (
          <Card style={styles.emptyCard} elevation={2}>
            <Card.Content style={styles.emptyContent}>
              <MaterialCommunityIcons
                name="account-group-outline"
                size={60}
                color={theme.colors.outline}
              />
              <Text variant="titleMedium" style={styles.emptyTitle}>
                No patients found
              </Text>
              <Text variant="bodyMedium" style={styles.emptySubtitle}>
                Try adjusting your search or filters
              </Text>
            </Card.Content>
          </Card>
        ) : (
          filteredPatients.map(renderPatientCard)
        )}
      </ScrollView>

      {/* FAB */}
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => {}}
        label="Add Patient"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  header: {
    padding: 20,
    alignItems: 'center',
    paddingTop: 30,
  },
  headerTitle: {
    color: 'white',
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 5,
  },
  headerSubtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
  },
  searchContainer: {
    backgroundColor: 'white',
    padding: 15,
    elevation: 2,
  },
  searchbar: {
    marginBottom: 15,
    elevation: 0,
    backgroundColor: '#F5F5F5',
  },
  filterContainer: {
    marginBottom: 5,
  },
  filterContent: {
    paddingHorizontal: 5,
  },
  filterButton: {
    marginHorizontal: 5,
  },
  filterButtonContent: {
    paddingHorizontal: 12,
  },
  content: {
    flex: 1,
    padding: 15,
  },
  emptyCard: {
    marginTop: 50,
    borderRadius: 12,
  },
  emptyContent: {
    alignItems: 'center',
    padding: 40,
  },
  emptyTitle: {
    marginTop: 15,
    marginBottom: 5,
    fontWeight: 'bold',
  },
  emptySubtitle: {
    color: '#757575',
    textAlign: 'center',
  },
  patientCard: {
    marginBottom: 15,
    borderRadius: 12,
  },
  patientHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  patientInfo: {
    flexDirection: 'row',
    flex: 1,
  },
  avatar: {
    marginRight: 15,
  },
  patientDetails: {
    flex: 1,
  },
  patientName: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  patientId: {
    color: '#757575',
    marginBottom: 4,
  },
  patientMeta: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  patientMetaText: {
    marginLeft: 4,
    color: '#757575',
  },
  patientStatus: {
    alignItems: 'flex-end',
  },
  statusChip: {
    height: 25,
  },
  divider: {
    marginVertical: 15,
  },
  patientStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statLabel: {
    color: '#757575',
    marginTop: 4,
    marginBottom: 2,
  },
  statValue: {
    fontWeight: '500',
  },
  recentFindings: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    padding: 10,
    borderRadius: 8,
    marginBottom: 15,
  },
  findingsText: {
    marginLeft: 8,
    flex: 1,
  },
  patientActions: {
    flexDirection: 'row',
    gap: 10,
  },
  actionButton: {
    flex: 1,
  },
  actionButtonContent: {
    paddingVertical: 4,
  },
  fab: {
    position: 'absolute',
    margin: 16,
    right: 0,
    bottom: 0,
  },
});

export default PatientRecordsScreen; 