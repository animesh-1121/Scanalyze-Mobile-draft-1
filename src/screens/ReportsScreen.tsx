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
  Badge,
} from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const ReportsScreen: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const theme = useTheme();

  // Mock reports data
  const reports = [
    {
      id: '1',
      patientName: 'John Smith',
      scanType: 'Chest X-Ray',
      date: '2024-01-15',
      status: 'completed',
      findings: 'Pulmonary nodule detected',
      severity: 'Moderate',
      confidence: 94,
    },
    {
      id: '2',
      patientName: 'Sarah Johnson',
      scanType: 'Brain MRI',
      date: '2024-01-14',
      status: 'completed',
      findings: 'Normal findings',
      severity: 'Normal',
      confidence: 98,
    },
    {
      id: '3',
      patientName: 'Mike Davis',
      scanType: 'Abdominal CT',
      date: '2024-01-13',
      status: 'completed',
      findings: 'Liver lesion identified',
      severity: 'Mild',
      confidence: 87,
    },
    {
      id: '4',
      patientName: 'Emily Wilson',
      scanType: 'Chest X-Ray',
      date: '2024-01-12',
      status: 'pending',
      findings: 'Under review',
      severity: 'Pending',
      confidence: 0,
    },
    {
      id: '5',
      patientName: 'David Brown',
      scanType: 'Spine MRI',
      date: '2024-01-11',
      status: 'completed',
      findings: 'Herniated disc L4-L5',
      severity: 'Severe',
      confidence: 92,
    },
  ];

  const filters = [
    { key: 'all', label: 'All', icon: 'view-list' },
    { key: 'completed', label: 'Completed', icon: 'check-circle' },
    { key: 'pending', label: 'Pending', icon: 'clock' },
    { key: 'abnormal', label: 'Abnormal', icon: 'alert-circle' },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'severe':
        return theme.colors.error;
      case 'moderate':
        return theme.colors.warning;
      case 'mild':
        return theme.colors.info;
      case 'normal':
        return theme.colors.success;
      case 'pending':
        return theme.colors.outline;
      default:
        return theme.colors.primary;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return theme.colors.success;
      case 'pending':
        return theme.colors.warning;
      default:
        return theme.colors.primary;
    }
  };

  const filteredReports = reports.filter(report => {
    const matchesSearch = report.patientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         report.scanType.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = selectedFilter === 'all' || 
                         (selectedFilter === 'completed' && report.status === 'completed') ||
                         (selectedFilter === 'pending' && report.status === 'pending') ||
                         (selectedFilter === 'abnormal' && report.severity !== 'Normal' && report.severity !== 'Pending');
    
    return matchesSearch && matchesFilter;
  });

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.secondary]}
        style={styles.header}
      >
        <MaterialCommunityIcons
          name="file-document-plus"
          size={40}
          color="white"
        />
        <Text variant="headlineSmall" style={styles.headerTitle}>
          Reports
        </Text>
        <Text variant="bodyMedium" style={styles.headerSubtitle}>
          View and manage analysis reports
        </Text>
      </LinearGradient>

      {/* Search and Filters */}
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Search reports..."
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

      {/* Reports List */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {filteredReports.length === 0 ? (
          <Card style={styles.emptyCard} elevation={2}>
            <Card.Content style={styles.emptyContent}>
              <MaterialCommunityIcons
                name="file-document-outline"
                size={60}
                color={theme.colors.outline}
              />
              <Text variant="titleMedium" style={styles.emptyTitle}>
                No reports found
              </Text>
              <Text variant="bodyMedium" style={styles.emptySubtitle}>
                Try adjusting your search or filters
              </Text>
            </Card.Content>
          </Card>
        ) : (
          filteredReports.map((report) => (
            <Card key={report.id} style={styles.reportCard} elevation={2}>
              <Card.Content>
                <View style={styles.reportHeader}>
                  <View style={styles.reportInfo}>
                    <Text variant="titleMedium" style={styles.patientName}>
                      {report.patientName}
                    </Text>
                    <Text variant="bodyMedium" style={styles.scanType}>
                      {report.scanType}
                    </Text>
                    <Text variant="bodySmall" style={styles.scanDate}>
                      {report.date}
                    </Text>
                  </View>
                  <View style={styles.reportStatus}>
                    <Chip
                      mode="flat"
                      style={[
                        styles.statusChip,
                        { backgroundColor: getStatusColor(report.status) + '20' }
                      ]}
                      textStyle={{ color: getStatusColor(report.status) }}
                    >
                      {report.status}
                    </Chip>
                    {report.confidence > 0 && (
                      <Badge style={styles.confidenceBadge}>
                        {report.confidence}%
                      </Badge>
                    )}
                  </View>
                </View>

                <View style={styles.reportDetails}>
                  <View style={styles.findingContainer}>
                    <MaterialCommunityIcons
                      name="magnify"
                      size={16}
                      color={theme.colors.primary}
                    />
                    <Text variant="bodyMedium" style={styles.findings}>
                      {report.findings}
                    </Text>
                  </View>
                  
                  <View style={styles.severityContainer}>
                    <Chip
                      mode="flat"
                      style={[
                        styles.severityChip,
                        { backgroundColor: getSeverityColor(report.severity) + '20' }
                      ]}
                      textStyle={{ color: getSeverityColor(report.severity) }}
                    >
                      {report.severity}
                    </Chip>
                  </View>
                </View>

                <View style={styles.reportActions}>
                  <Button
                    mode="outlined"
                    icon="eye"
                    onPress={() => {}}
                    style={styles.actionButton}
                    contentStyle={styles.actionButtonContent}
                  >
                    View
                  </Button>
                  <Button
                    mode="outlined"
                    icon="share"
                    onPress={() => {}}
                    style={styles.actionButton}
                    contentStyle={styles.actionButtonContent}
                  >
                    Share
                  </Button>
                  <Button
                    mode="outlined"
                    icon="download"
                    onPress={() => {}}
                    style={styles.actionButton}
                    contentStyle={styles.actionButtonContent}
                  >
                    PDF
                  </Button>
                </View>
              </Card.Content>
            </Card>
          ))
        )}
      </ScrollView>

      {/* FAB */}
      <FAB
        icon="plus"
        style={styles.fab}
        onPress={() => {}}
        label="New Report"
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
  reportCard: {
    marginBottom: 15,
    borderRadius: 12,
  },
  reportHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 15,
  },
  reportInfo: {
    flex: 1,
  },
  patientName: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  scanType: {
    color: '#757575',
    marginBottom: 2,
  },
  scanDate: {
    color: '#9E9E9E',
  },
  reportStatus: {
    alignItems: 'flex-end',
    gap: 5,
  },
  statusChip: {
    height: 25,
  },
  confidenceBadge: {
    backgroundColor: '#4CAF50',
  },
  reportDetails: {
    marginBottom: 15,
  },
  findingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  findings: {
    marginLeft: 8,
    flex: 1,
  },
  severityContainer: {
    alignItems: 'flex-start',
  },
  severityChip: {
    height: 25,
  },
  reportActions: {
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

export default ReportsScreen; 