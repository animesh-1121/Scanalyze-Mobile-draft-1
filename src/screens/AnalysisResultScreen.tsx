import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';
import {
  Text,
  Card,
  Button,
  Surface,
  useTheme,
  Chip,
  Divider,
  List,
  Badge,
} from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

interface AnalysisResultScreenProps {
  route: any;
  navigation: any;
}

const AnalysisResultScreen: React.FC<AnalysisResultScreenProps> = ({ route, navigation }) => {
  const [activeTab, setActiveTab] = useState('overview');
  const { imageUri } = route.params;
  const theme = useTheme();

  // Mock analysis results
  const analysisResults = {
    patientInfo: {
      name: 'John Smith',
      age: 45,
      gender: 'Male',
      scanDate: '2024-01-15',
      scanType: 'Chest X-Ray',
    },
    summary: {
      overallAssessment: 'Abnormal',
      confidence: 94,
      primaryFinding: 'Pulmonary nodule detected in right upper lobe',
      severity: 'Moderate',
    },
    findings: [
      {
        id: '1',
        finding: 'Pulmonary nodule',
        location: 'Right upper lobe',
        size: '1.2 cm',
        confidence: 94,
        severity: 'Moderate',
        description: 'Well-defined nodular opacity in the right upper lobe measuring 1.2 cm in diameter.',
        recommendations: 'Follow-up CT scan recommended in 3 months to assess for growth.',
      },
      {
        id: '2',
        finding: 'Mild cardiomegaly',
        location: 'Cardiac silhouette',
        size: 'N/A',
        confidence: 87,
        severity: 'Mild',
        description: 'Slight enlargement of the cardiac silhouette, cardiothoracic ratio approximately 0.55.',
        recommendations: 'Consider echocardiogram for further cardiac evaluation.',
      },
      {
        id: '3',
        finding: 'Minor pleural thickening',
        location: 'Right costophrenic angle',
        size: 'N/A',
        confidence: 76,
        severity: 'Mild',
        description: 'Minimal pleural thickening noted in the right costophrenic angle.',
        recommendations: 'Clinical correlation recommended. No immediate intervention required.',
      },
    ],
    correlator: {
      differentialDiagnosis: [
        { diagnosis: 'Primary lung cancer', probability: 35 },
        { diagnosis: 'Metastatic disease', probability: 25 },
        { diagnosis: 'Benign granuloma', probability: 20 },
        { diagnosis: 'Infectious nodule', probability: 15 },
        { diagnosis: 'Other benign lesion', probability: 5 },
      ],
      riskFactors: [
        'Age > 40 years',
        'Smoking history',
        'Family history of lung cancer',
        'Previous exposure to radon',
      ],
      nextSteps: [
        'Schedule follow-up CT scan in 3 months',
        'Consider PET scan for metabolic evaluation',
        'Refer to pulmonologist for further evaluation',
        'Monitor for symptoms of respiratory distress',
      ],
      similarCases: [
        {
          caseId: 'CASE-001',
          similarity: 89,
          outcome: 'Benign granuloma',
          followUp: 'Resolved with observation',
        },
        {
          caseId: 'CASE-002',
          similarity: 76,
          outcome: 'Primary adenocarcinoma',
          followUp: 'Surgical resection successful',
        },
      ],
    },
  };

  const getSeverityColor = (severity: string) => {
    switch (severity.toLowerCase()) {
      case 'severe':
        return theme.colors.error;
      case 'moderate':
        return theme.colors.warning;
      case 'mild':
        return theme.colors.info;
      default:
        return theme.colors.success;
    }
  };

  const renderOverview = () => (
    <View>
      {/* Patient Info */}
      <Card style={styles.sectionCard} elevation={2}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Patient Information
          </Text>
          <View style={styles.patientInfo}>
            <View style={styles.infoRow}>
              <Text variant="bodyMedium" style={styles.infoLabel}>Name:</Text>
              <Text variant="bodyMedium" style={styles.infoValue}>{analysisResults.patientInfo.name}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text variant="bodyMedium" style={styles.infoLabel}>Age:</Text>
              <Text variant="bodyMedium" style={styles.infoValue}>{analysisResults.patientInfo.age} years</Text>
            </View>
            <View style={styles.infoRow}>
              <Text variant="bodyMedium" style={styles.infoLabel}>Gender:</Text>
              <Text variant="bodyMedium" style={styles.infoValue}>{analysisResults.patientInfo.gender}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text variant="bodyMedium" style={styles.infoLabel}>Scan Date:</Text>
              <Text variant="bodyMedium" style={styles.infoValue}>{analysisResults.patientInfo.scanDate}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text variant="bodyMedium" style={styles.infoLabel}>Scan Type:</Text>
              <Text variant="bodyMedium" style={styles.infoValue}>{analysisResults.patientInfo.scanType}</Text>
            </View>
          </View>
        </Card.Content>
      </Card>

      {/* Summary */}
      <Card style={styles.sectionCard} elevation={2}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Analysis Summary
          </Text>
          <View style={styles.summaryContainer}>
            <View style={styles.summaryHeader}>
              <Chip
                mode="flat"
                style={[
                  styles.assessmentChip,
                  { backgroundColor: getSeverityColor(analysisResults.summary.overallAssessment) + '20' }
                ]}
                textStyle={{ color: getSeverityColor(analysisResults.summary.overallAssessment) }}
              >
                {analysisResults.summary.overallAssessment}
              </Chip>
              <Badge style={styles.confidenceBadge}>
                {analysisResults.summary.confidence}%
              </Badge>
            </View>
            <Text variant="bodyLarge" style={styles.primaryFinding}>
              {analysisResults.summary.primaryFinding}
            </Text>
            <Text variant="bodyMedium" style={styles.severityText}>
              Severity: <Text style={{ color: getSeverityColor(analysisResults.summary.severity) }}>
                {analysisResults.summary.severity}
              </Text>
            </Text>
          </View>
        </Card.Content>
      </Card>

      {/* Image */}
      <Card style={styles.sectionCard} elevation={2}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Analyzed Image
          </Text>
          <Surface style={styles.imageContainer} elevation={2}>
            <Image
              source={{ uri: imageUri }}
              style={styles.resultImage}
              resizeMode="contain"
            />
          </Surface>
        </Card.Content>
      </Card>
    </View>
  );

  const renderDetailedFindings = () => (
    <View>
      {analysisResults.findings.map((finding, index) => (
        <Card key={finding.id} style={styles.sectionCard} elevation={2}>
          <Card.Content>
            <View style={styles.findingHeader}>
              <Text variant="titleMedium" style={styles.findingTitle}>
                {finding.finding}
              </Text>
              <View style={styles.findingBadges}>
                <Chip
                  mode="flat"
                  style={[
                    styles.severityChip,
                    { backgroundColor: getSeverityColor(finding.severity) + '20' }
                  ]}
                  textStyle={{ color: getSeverityColor(finding.severity) }}
                >
                  {finding.severity}
                </Chip>
                <Badge style={styles.confidenceBadge}>
                  {finding.confidence}%
                </Badge>
              </View>
            </View>
            
            <View style={styles.findingDetails}>
              <View style={styles.detailRow}>
                <MaterialCommunityIcons name="map-marker" size={16} color={theme.colors.primary} />
                <Text variant="bodyMedium" style={styles.detailText}>
                  Location: {finding.location}
                </Text>
              </View>
              {finding.size !== 'N/A' && (
                <View style={styles.detailRow}>
                  <MaterialCommunityIcons name="ruler" size={16} color={theme.colors.primary} />
                  <Text variant="bodyMedium" style={styles.detailText}>
                    Size: {finding.size}
                  </Text>
                </View>
              )}
            </View>

            <Divider style={styles.divider} />
            
            <Text variant="bodyMedium" style={styles.description}>
              {finding.description}
            </Text>
            
            <View style={styles.recommendationContainer}>
              <MaterialCommunityIcons name="lightbulb" size={20} color={theme.colors.warning} />
              <Text variant="bodyMedium" style={styles.recommendation}>
                {finding.recommendations}
              </Text>
            </View>
          </Card.Content>
        </Card>
      ))}
    </View>
  );

  const renderCorrelator = () => (
    <View>
      {/* Differential Diagnosis */}
      <Card style={styles.sectionCard} elevation={2}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Differential Diagnosis
          </Text>
          {analysisResults.correlator.differentialDiagnosis.map((diagnosis, index) => (
            <View key={index} style={styles.diagnosisItem}>
              <View style={styles.diagnosisHeader}>
                <Text variant="bodyMedium" style={styles.diagnosisName}>
                  {diagnosis.diagnosis}
                </Text>
                <Text variant="bodyMedium" style={styles.diagnosisProbability}>
                  {diagnosis.probability}%
                </Text>
              </View>
              <View style={styles.probabilityBar}>
                <View 
                  style={[
                    styles.probabilityFill,
                    { 
                      width: `${diagnosis.probability}%`,
                      backgroundColor: theme.colors.primary 
                    }
                  ]} 
                />
              </View>
            </View>
          ))}
        </Card.Content>
      </Card>

      {/* Risk Factors */}
      <Card style={styles.sectionCard} elevation={2}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Risk Factors
          </Text>
          {analysisResults.correlator.riskFactors.map((factor, index) => (
            <View key={index} style={styles.riskFactorItem}>
              <MaterialCommunityIcons name="alert-circle" size={20} color={theme.colors.warning} />
              <Text variant="bodyMedium" style={styles.riskFactorText}>
                {factor}
              </Text>
            </View>
          ))}
        </Card.Content>
      </Card>

      {/* Next Steps */}
      <Card style={styles.sectionCard} elevation={2}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Recommended Next Steps
          </Text>
          {analysisResults.correlator.nextSteps.map((step, index) => (
            <View key={index} style={styles.nextStepItem}>
              <MaterialCommunityIcons name="arrow-right" size={20} color={theme.colors.primary} />
              <Text variant="bodyMedium" style={styles.nextStepText}>
                {step}
              </Text>
            </View>
          ))}
        </Card.Content>
      </Card>

      {/* Similar Cases */}
      <Card style={styles.sectionCard} elevation={2}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Similar Cases
          </Text>
          {analysisResults.correlator.similarCases.map((case_, index) => (
            <Surface key={index} style={styles.similarCase} elevation={1}>
              <View style={styles.caseHeader}>
                <Text variant="bodyMedium" style={styles.caseId}>
                  {case_.caseId}
                </Text>
                <Chip mode="flat" style={styles.similarityChip}>
                  {case_.similarity}% similar
                </Chip>
              </View>
              <Text variant="bodyMedium" style={styles.caseOutcome}>
                Outcome: {case_.outcome}
              </Text>
              <Text variant="bodySmall" style={styles.caseFollowUp}>
                Follow-up: {case_.followUp}
              </Text>
            </Surface>
          ))}
        </Card.Content>
      </Card>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.secondary]}
        style={styles.header}
      >
        <MaterialCommunityIcons
          name="brain"
          size={40}
          color="white"
        />
        <Text variant="headlineSmall" style={styles.headerTitle}>
          Analysis Results
        </Text>
        <Text variant="bodyMedium" style={styles.headerSubtitle}>
          AI-powered diagnostic insights
        </Text>
      </LinearGradient>

      {/* Tab Navigation */}
      <View style={styles.tabContainer}>
        <Button
          mode={activeTab === 'overview' ? 'contained' : 'outlined'}
          onPress={() => setActiveTab('overview')}
          style={styles.tabButton}
        >
          Overview
        </Button>
        <Button
          mode={activeTab === 'findings' ? 'contained' : 'outlined'}
          onPress={() => setActiveTab('findings')}
          style={styles.tabButton}
        >
          Detailed Findings
        </Button>
        <Button
          mode={activeTab === 'correlator' ? 'contained' : 'outlined'}
          onPress={() => setActiveTab('correlator')}
          style={styles.tabButton}
        >
          Correlator
        </Button>
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {activeTab === 'overview' && renderOverview()}
        {activeTab === 'findings' && renderDetailedFindings()}
        {activeTab === 'correlator' && renderCorrelator()}
      </ScrollView>

      {/* Action Buttons */}
      <View style={styles.actionButtons}>
        <Button
          mode="contained"
          icon="share"
          onPress={() => {}}
          style={styles.actionButton}
        >
          Share Report
        </Button>
        <Button
          mode="outlined"
          icon="download"
          onPress={() => {}}
          style={styles.actionButton}
        >
          Download PDF
        </Button>
      </View>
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
  tabContainer: {
    flexDirection: 'row',
    padding: 15,
    backgroundColor: 'white',
    elevation: 2,
  },
  tabButton: {
    flex: 1,
    marginHorizontal: 5,
  },
  content: {
    flex: 1,
    padding: 15,
  },
  sectionCard: {
    marginBottom: 15,
    borderRadius: 12,
  },
  sectionTitle: {
    fontWeight: 'bold',
    marginBottom: 15,
  },
  patientInfo: {
    gap: 8,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  infoLabel: {
    fontWeight: '500',
    color: '#757575',
  },
  infoValue: {
    fontWeight: '500',
  },
  summaryContainer: {
    gap: 10,
  },
  summaryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  assessmentChip: {
    height: 30,
  },
  confidenceBadge: {
    backgroundColor: '#4CAF50',
  },
  primaryFinding: {
    fontWeight: 'bold',
    marginTop: 5,
  },
  severityText: {
    marginTop: 5,
  },
  imageContainer: {
    borderRadius: 12,
    overflow: 'hidden',
    backgroundColor: '#F5F5F5',
  },
  resultImage: {
    width: '100%',
    height: 200,
  },
  findingHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 10,
  },
  findingTitle: {
    fontWeight: 'bold',
    flex: 1,
    marginRight: 10,
  },
  findingBadges: {
    alignItems: 'flex-end',
    gap: 5,
  },
  severityChip: {
    height: 25,
  },
  findingDetails: {
    gap: 5,
    marginBottom: 10,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  detailText: {
    marginLeft: 8,
  },
  divider: {
    marginVertical: 10,
  },
  description: {
    marginBottom: 10,
    lineHeight: 20,
  },
  recommendationContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFF3E0',
    padding: 10,
    borderRadius: 8,
  },
  recommendation: {
    marginLeft: 8,
    flex: 1,
    fontStyle: 'italic',
  },
  diagnosisItem: {
    marginBottom: 15,
  },
  diagnosisHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  diagnosisName: {
    fontWeight: '500',
  },
  diagnosisProbability: {
    fontWeight: 'bold',
  },
  probabilityBar: {
    height: 6,
    backgroundColor: '#E0E0E0',
    borderRadius: 3,
    overflow: 'hidden',
  },
  probabilityFill: {
    height: '100%',
    borderRadius: 3,
  },
  riskFactorItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  riskFactorText: {
    marginLeft: 8,
  },
  nextStepItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  nextStepText: {
    marginLeft: 8,
  },
  similarCase: {
    padding: 12,
    marginBottom: 10,
    borderRadius: 8,
    backgroundColor: 'white',
  },
  caseHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  caseId: {
    fontWeight: 'bold',
  },
  similarityChip: {
    height: 25,
  },
  caseOutcome: {
    marginBottom: 2,
  },
  caseFollowUp: {
    color: '#757575',
  },
  actionButtons: {
    flexDirection: 'row',
    padding: 15,
    gap: 10,
    backgroundColor: 'white',
    elevation: 4,
  },
  actionButton: {
    flex: 1,
  },
});

export default AnalysisResultScreen; 