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
  SegmentedButtons,
} from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const AnalyticsScreen: React.FC = () => {
  const [timeRange, setTimeRange] = useState('month');
  const theme = useTheme();

  // Mock analytics data
  const analyticsData = {
    overview: {
      totalScans: 1247,
      thisPeriod: 89,
      accuracy: 94.2,
      avgProcessingTime: 2.3,
    },
    scanTypes: [
      { type: 'Chest X-Ray', count: 456, percentage: 36.6 },
      { type: 'Brain MRI', count: 234, percentage: 18.8 },
      { type: 'Abdominal CT', count: 198, percentage: 15.9 },
      { type: 'Spine MRI', count: 156, percentage: 12.5 },
      { type: 'Other', count: 203, percentage: 16.2 },
    ],
    findings: [
      { finding: 'Normal', count: 892, percentage: 71.5 },
      { finding: 'Mild Abnormalities', count: 234, percentage: 18.8 },
      { finding: 'Moderate Abnormalities', count: 89, percentage: 7.1 },
      { finding: 'Severe Abnormalities', count: 32, percentage: 2.6 },
    ],
    trends: [
      { month: 'Jan', scans: 89, accuracy: 93.2 },
      { month: 'Feb', scans: 92, accuracy: 94.1 },
      { month: 'Mar', scans: 87, accuracy: 93.8 },
      { month: 'Apr', scans: 95, accuracy: 94.5 },
      { month: 'May', scans: 91, accuracy: 94.2 },
      { month: 'Jun', scans: 88, accuracy: 94.8 },
    ],
  };

  const renderOverviewCards = () => (
    <View style={styles.overviewContainer}>
      <Card style={styles.overviewCard} elevation={2}>
        <Card.Content style={styles.overviewContent}>
          <MaterialCommunityIcons
            name="scan-helper"
            size={30}
            color={theme.colors.primary}
          />
          <Text variant="headlineMedium" style={styles.overviewValue}>
            {analyticsData.overview.totalScans}
          </Text>
          <Text variant="bodyMedium" style={styles.overviewLabel}>
            Total Scans
          </Text>
        </Card.Content>
      </Card>

      <Card style={styles.overviewCard} elevation={2}>
        <Card.Content style={styles.overviewContent}>
          <MaterialCommunityIcons
            name="calendar-month"
            size={30}
            color={theme.colors.secondary}
          />
          <Text variant="headlineMedium" style={styles.overviewValue}>
            {analyticsData.overview.thisPeriod}
          </Text>
          <Text variant="bodyMedium" style={styles.overviewLabel}>
            This {timeRange === 'week' ? 'Week' : timeRange === 'month' ? 'Month' : 'Year'}
          </Text>
        </Card.Content>
      </Card>

      <Card style={styles.overviewCard} elevation={2}>
        <Card.Content style={styles.overviewContent}>
          <MaterialCommunityIcons
            name="check-circle"
            size={30}
            color={theme.colors.success}
          />
          <Text variant="headlineMedium" style={styles.overviewValue}>
            {analyticsData.overview.accuracy}%
          </Text>
          <Text variant="bodyMedium" style={styles.overviewLabel}>
            Accuracy Rate
          </Text>
        </Card.Content>
      </Card>

      <Card style={styles.overviewCard} elevation={2}>
        <Card.Content style={styles.overviewContent}>
          <MaterialCommunityIcons
            name="clock-outline"
            size={30}
            color={theme.colors.warning}
          />
          <Text variant="headlineMedium" style={styles.overviewValue}>
            {analyticsData.overview.avgProcessingTime}s
          </Text>
          <Text variant="bodyMedium" style={styles.overviewLabel}>
            Avg Processing
          </Text>
        </Card.Content>
      </Card>
    </View>
  );

  const renderScanTypesChart = () => (
    <Card style={styles.chartCard} elevation={2}>
      <Card.Content>
        <Text variant="titleLarge" style={styles.chartTitle}>
          Scan Types Distribution
        </Text>
        <View style={styles.chartContainer}>
          {analyticsData.scanTypes.map((item, index) => (
            <View key={index} style={styles.chartItem}>
              <View style={styles.chartBarContainer}>
                <View 
                  style={[
                    styles.chartBar,
                    { 
                      width: `${item.percentage}%`,
                      backgroundColor: theme.colors.primary 
                    }
                  ]} 
                />
              </View>
              <View style={styles.chartItemInfo}>
                <Text variant="bodyMedium" style={styles.chartItemLabel}>
                  {item.type}
                </Text>
                <Text variant="bodySmall" style={styles.chartItemValue}>
                  {item.count} ({item.percentage}%)
                </Text>
              </View>
            </View>
          ))}
        </View>
      </Card.Content>
    </Card>
  );

  const renderFindingsChart = () => (
    <Card style={styles.chartCard} elevation={2}>
      <Card.Content>
        <Text variant="titleLarge" style={styles.chartTitle}>
          Findings Distribution
        </Text>
        <View style={styles.findingsContainer}>
          {analyticsData.findings.map((item, index) => (
            <View key={index} style={styles.findingItem}>
              <View style={styles.findingHeader}>
                <Text variant="bodyMedium" style={styles.findingLabel}>
                  {item.finding}
                </Text>
                <Text variant="bodyMedium" style={styles.findingValue}>
                  {item.count}
                </Text>
              </View>
              <View style={styles.findingBarContainer}>
                <View 
                  style={[
                    styles.findingBar,
                    { 
                      width: `${item.percentage}%`,
                      backgroundColor: index === 0 ? theme.colors.success : 
                                     index === 1 ? theme.colors.info :
                                     index === 2 ? theme.colors.warning : theme.colors.error
                    }
                  ]} 
                />
              </View>
              <Text variant="bodySmall" style={styles.findingPercentage}>
                {item.percentage}%
              </Text>
            </View>
          ))}
        </View>
      </Card.Content>
    </Card>
  );

  const renderTrendsChart = () => (
    <Card style={styles.chartCard} elevation={2}>
      <Card.Content>
        <Text variant="titleLarge" style={styles.chartTitle}>
          Monthly Trends
        </Text>
        <View style={styles.trendsContainer}>
          <View style={styles.trendsHeader}>
            <Text variant="bodyMedium" style={styles.trendsHeaderText}>Month</Text>
            <Text variant="bodyMedium" style={styles.trendsHeaderText}>Scans</Text>
            <Text variant="bodyMedium" style={styles.trendsHeaderText}>Accuracy</Text>
          </View>
          {analyticsData.trends.map((item, index) => (
            <View key={index} style={styles.trendItem}>
              <Text variant="bodyMedium" style={styles.trendMonth}>
                {item.month}
              </Text>
              <Text variant="bodyMedium" style={styles.trendScans}>
                {item.scans}
              </Text>
              <Text variant="bodyMedium" style={styles.trendAccuracy}>
                {item.accuracy}%
              </Text>
            </View>
          ))}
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
          name="chart-line"
          size={40}
          color="white"
        />
        <Text variant="headlineSmall" style={styles.headerTitle}>
          Analytics
        </Text>
        <Text variant="bodyMedium" style={styles.headerSubtitle}>
          Performance insights and trends
        </Text>
      </LinearGradient>

      {/* Time Range Selector */}
      <View style={styles.timeRangeContainer}>
        <SegmentedButtons
          value={timeRange}
          onValueChange={setTimeRange}
          buttons={[
            { value: 'week', label: 'Week' },
            { value: 'month', label: 'Month' },
            { value: 'year', label: 'Year' },
          ]}
          style={styles.segmentedButtons}
        />
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Overview Cards */}
        {renderOverviewCards()}

        {/* Scan Types Chart */}
        {renderScanTypesChart()}

        {/* Findings Chart */}
        {renderFindingsChart()}

        {/* Trends Chart */}
        {renderTrendsChart()}

        {/* Insights */}
        <Card style={styles.insightsCard} elevation={2}>
          <Card.Content>
            <Text variant="titleLarge" style={styles.insightsTitle}>
              Key Insights
            </Text>
            <View style={styles.insightsList}>
              <View style={styles.insightItem}>
                <MaterialCommunityIcons
                  name="trending-up"
                  size={20}
                  color={theme.colors.success}
                />
                <Text variant="bodyMedium" style={styles.insightText}>
                  Accuracy has improved by 2.3% over the last 6 months
                </Text>
              </View>
              <View style={styles.insightItem}>
                <MaterialCommunityIcons
                  name="clock-fast"
                  size={20}
                  color={theme.colors.info}
                />
                <Text variant="bodyMedium" style={styles.insightText}>
                  Average processing time reduced by 0.8 seconds
                </Text>
              </View>
              <View style={styles.insightItem}>
                <MaterialCommunityIcons
                  name="chart-line"
                  size={20}
                  color={theme.colors.primary}
                />
                <Text variant="bodyMedium" style={styles.insightText}>
                  Chest X-Rays account for 36.6% of all scans
                </Text>
              </View>
              <View style={styles.insightItem}>
                <MaterialCommunityIcons
                  name="alert-circle"
                  size={20}
                  color={theme.colors.warning}
                />
                <Text variant="bodyMedium" style={styles.insightText}>
                  28.5% of scans show some form of abnormality
                </Text>
              </View>
            </View>
          </Card.Content>
        </Card>
      </ScrollView>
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
  timeRangeContainer: {
    backgroundColor: 'white',
    padding: 15,
    elevation: 2,
  },
  segmentedButtons: {
    marginBottom: 5,
  },
  content: {
    flex: 1,
    padding: 15,
  },
  overviewContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },
  overviewCard: {
    width: (width - 50) / 2,
    borderRadius: 12,
  },
  overviewContent: {
    alignItems: 'center',
    padding: 16,
  },
  overviewValue: {
    fontWeight: 'bold',
    marginTop: 8,
    marginBottom: 4,
  },
  overviewLabel: {
    color: '#757575',
    textAlign: 'center',
  },
  chartCard: {
    marginBottom: 20,
    borderRadius: 12,
  },
  chartTitle: {
    fontWeight: 'bold',
    marginBottom: 20,
  },
  chartContainer: {
    gap: 15,
  },
  chartItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  chartBarContainer: {
    width: 100,
    height: 8,
    backgroundColor: '#E0E0E0',
    borderRadius: 4,
    marginRight: 15,
    overflow: 'hidden',
  },
  chartBar: {
    height: '100%',
    borderRadius: 4,
  },
  chartItemInfo: {
    flex: 1,
  },
  chartItemLabel: {
    fontWeight: '500',
    marginBottom: 2,
  },
  chartItemValue: {
    color: '#757575',
  },
  findingsContainer: {
    gap: 15,
  },
  findingItem: {
    marginBottom: 10,
  },
  findingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  findingLabel: {
    fontWeight: '500',
  },
  findingValue: {
    fontWeight: 'bold',
  },
  findingBarContainer: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    marginBottom: 2,
    overflow: 'hidden',
  },
  findingBar: {
    height: '100%',
    borderRadius: 3,
  },
  findingPercentage: {
    color: '#757575',
    textAlign: 'right',
  },
  trendsContainer: {
    gap: 10,
  },
  trendsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  trendsHeaderText: {
    fontWeight: 'bold',
    flex: 1,
    textAlign: 'center',
  },
  trendItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  trendMonth: {
    flex: 1,
    textAlign: 'center',
    fontWeight: '500',
  },
  trendScans: {
    flex: 1,
    textAlign: 'center',
  },
  trendAccuracy: {
    flex: 1,
    textAlign: 'center',
    color: '#4CAF50',
    fontWeight: '500',
  },
  insightsCard: {
    marginBottom: 20,
    borderRadius: 12,
  },
  insightsTitle: {
    fontWeight: 'bold',
    marginBottom: 20,
  },
  insightsList: {
    gap: 15,
  },
  insightItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  insightText: {
    marginLeft: 10,
    flex: 1,
    lineHeight: 20,
  },
});

export default AnalyticsScreen; 