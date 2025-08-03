import React from 'react';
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
} from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const DashboardScreen: React.FC = () => {
  const theme = useTheme();

  const stats = [
    {
      title: 'Total Scans',
      value: '1,247',
      icon: 'scan-helper',
      color: theme.colors.primary,
      change: '+12%',
    },
    {
      title: 'This Month',
      value: '89',
      icon: 'calendar-month',
      color: theme.colors.secondary,
      change: '+8%',
    },
    {
      title: 'Pending',
      value: '23',
      icon: 'clock-outline',
      color: theme.colors.warning,
      change: '-5%',
    },
    {
      title: 'Completed',
      value: '1,224',
      icon: 'check-circle',
      color: theme.colors.success,
      change: '+15%',
    },
  ];

  const recentScans = [
    {
      id: '1',
      patientName: 'John Smith',
      scanType: 'Chest X-Ray',
      date: '2024-01-15',
      status: 'completed',
      findings: 'Normal',
    },
    {
      id: '2',
      patientName: 'Sarah Johnson',
      scanType: 'Brain MRI',
      date: '2024-01-14',
      status: 'pending',
      findings: 'Under Review',
    },
    {
      id: '3',
      patientName: 'Mike Davis',
      scanType: 'Abdominal CT',
      date: '2024-01-13',
      status: 'completed',
      findings: 'Abnormal',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return theme.colors.success;
      case 'pending':
        return theme.colors.warning;
      case 'abnormal':
        return theme.colors.error;
      default:
        return theme.colors.primary;
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Welcome Section */}
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.secondary]}
        style={styles.welcomeSection}
      >
        <View style={styles.welcomeContent}>
          <MaterialCommunityIcons
            name="account-circle"
            size={50}
            color="white"
          />
          <View style={styles.welcomeText}>
            <Text variant="headlineSmall" style={styles.welcomeTitle}>
              Welcome back, Dr. Smith
            </Text>
            <Text variant="bodyMedium" style={styles.welcomeSubtitle}>
              Here's your diagnostic overview
            </Text>
          </View>
        </View>
      </LinearGradient>

      {/* Quick Actions */}
      <View style={styles.quickActions}>
        <Button
          mode="contained"
          icon="camera"
          onPress={() => {}}
          style={styles.actionButton}
          contentStyle={styles.actionButtonContent}
        >
          New Scan
        </Button>
        <Button
          mode="outlined"
          icon="file-document"
          onPress={() => {}}
          style={styles.actionButton}
          contentStyle={styles.actionButtonContent}
        >
          View Reports
        </Button>
      </View>

      {/* Statistics Cards */}
      <View style={styles.statsContainer}>
        {stats.map((stat, index) => (
          <Card key={index} style={styles.statCard} elevation={2}>
            <Card.Content style={styles.statContent}>
              <View style={styles.statHeader}>
                <MaterialCommunityIcons
                  name={stat.icon as any}
                  size={24}
                  color={stat.color}
                />
                <Chip
                  mode="flat"
                  textStyle={{ fontSize: 10 }}
                  style={[styles.changeChip, { backgroundColor: stat.color + '20' }]}
                >
                  {stat.change}
                </Chip>
              </View>
              <Text variant="headlineMedium" style={styles.statValue}>
                {stat.value}
              </Text>
              <Text variant="bodyMedium" style={styles.statTitle}>
                {stat.title}
              </Text>
            </Card.Content>
          </Card>
        ))}
      </View>

      {/* Recent Scans */}
      <Card style={styles.recentCard} elevation={2}>
        <Card.Content>
          <View style={styles.cardHeader}>
            <Text variant="titleLarge" style={styles.cardTitle}>
              Recent Scans
            </Text>
            <Button mode="text" onPress={() => {}}>
              View All
            </Button>
          </View>
          
          {recentScans.map((scan) => (
            <Surface key={scan.id} style={styles.scanItem} elevation={1}>
              <View style={styles.scanInfo}>
                <Text variant="titleMedium" style={styles.patientName}>
                  {scan.patientName}
                </Text>
                <Text variant="bodyMedium" style={styles.scanType}>
                  {scan.scanType}
                </Text>
                <Text variant="bodySmall" style={styles.scanDate}>
                  {scan.date}
                </Text>
              </View>
              <View style={styles.scanStatus}>
                <Chip
                  mode="flat"
                  style={[
                    styles.statusChip,
                    { backgroundColor: getStatusColor(scan.status) + '20' }
                  ]}
                  textStyle={{ color: getStatusColor(scan.status) }}
                >
                  {scan.status}
                </Chip>
                <Text variant="bodySmall" style={styles.findings}>
                  {scan.findings}
                </Text>
              </View>
            </Surface>
          ))}
        </Card.Content>
      </Card>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FAFAFA',
  },
  welcomeSection: {
    padding: 20,
    paddingTop: 30,
  },
  welcomeContent: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  welcomeText: {
    marginLeft: 15,
    flex: 1,
  },
  welcomeTitle: {
    color: 'white',
    fontWeight: 'bold',
  },
  welcomeSubtitle: {
    color: 'rgba(255, 255, 255, 0.8)',
  },
  quickActions: {
    flexDirection: 'row',
    padding: 20,
    gap: 10,
  },
  actionButton: {
    flex: 1,
  },
  actionButtonContent: {
    paddingVertical: 8,
  },
  statsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
    gap: 10,
  },
  statCard: {
    width: (width - 40) / 2 - 5,
    marginBottom: 10,
  },
  statContent: {
    padding: 16,
  },
  statHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  changeChip: {
    height: 20,
  },
  statValue: {
    fontWeight: 'bold',
    marginBottom: 4,
  },
  statTitle: {
    color: '#757575',
  },
  recentCard: {
    margin: 20,
    marginTop: 10,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  cardTitle: {
    fontWeight: 'bold',
  },
  scanItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    marginBottom: 12,
    borderRadius: 8,
    backgroundColor: 'white',
  },
  scanInfo: {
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
  scanStatus: {
    alignItems: 'flex-end',
  },
  statusChip: {
    marginBottom: 4,
  },
  findings: {
    color: '#757575',
  },
});

export default DashboardScreen; 