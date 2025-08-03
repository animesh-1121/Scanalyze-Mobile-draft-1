import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  Image,
  Dimensions,
} from 'react-native';
import {
  Text,
  Button,
  Card,
  Surface,
  useTheme,
  ProgressBar,
  Chip,
} from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

interface UploadImageScreenProps {
  navigation: any;
}

const UploadImageScreen: React.FC<UploadImageScreenProps> = ({ navigation }) => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [analyzing, setAnalyzing] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState(0);
  const theme = useTheme();

  const requestPermissions = async () => {
    const { status: cameraStatus } = await ImagePicker.requestCameraPermissionsAsync();
    const { status: libraryStatus } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (cameraStatus !== 'granted' || libraryStatus !== 'granted') {
      Alert.alert(
        'Permissions Required',
        'Camera and photo library permissions are required to upload images.'
      );
      return false;
    }
    return true;
  };

  const pickImageFromGallery = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setSelectedImage(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick image from gallery');
    }
  };

  const takePhotoWithCamera = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    try {
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setSelectedImage(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to take photo');
    }
  };

  const simulateUploadAndAnalysis = async () => {
    if (!selectedImage) {
      Alert.alert('Error', 'Please select an image first');
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    // Simulate upload progress
    const uploadInterval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 1) {
          clearInterval(uploadInterval);
          setUploading(false);
          startAnalysis();
          return 1;
        }
        return prev + 0.1;
      });
    }, 200);

    // Simulate analysis progress
    const startAnalysis = () => {
      setAnalyzing(true);
      setAnalysisProgress(0);

      const analysisInterval = setInterval(() => {
        setAnalysisProgress((prev) => {
          if (prev >= 1) {
            clearInterval(analysisInterval);
            setAnalyzing(false);
            // Navigate to results screen
            navigation.navigate('AnalysisResult', {
              imageUri: selectedImage,
            });
            return 1;
          }
          return prev + 0.05;
        });
      }, 300);
    };
  };

  const getAnalysisStep = () => {
    if (analysisProgress < 0.2) return 'Initializing AI Model...';
    if (analysisProgress < 0.4) return 'Processing Image...';
    if (analysisProgress < 0.6) return 'Detecting Anomalies...';
    if (analysisProgress < 0.8) return 'Generating Report...';
    return 'Finalizing Results...';
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <LinearGradient
        colors={[theme.colors.primary, theme.colors.secondary]}
        style={styles.header}
      >
        <MaterialCommunityIcons
          name="cloud-upload"
          size={40}
          color="white"
        />
        <Text variant="headlineSmall" style={styles.headerTitle}>
          Upload X-Ray Image
        </Text>
        <Text variant="bodyMedium" style={styles.headerSubtitle}>
          Select an image from gallery or take a new photo
        </Text>
      </LinearGradient>

      {/* Upload Options */}
      <Card style={styles.uploadCard} elevation={4}>
        <Card.Content>
          <Text variant="titleLarge" style={styles.cardTitle}>
            Choose Upload Method
          </Text>
          
          <View style={styles.uploadButtons}>
            <Button
              mode="contained"
              icon="image-multiple"
              onPress={pickImageFromGallery}
              style={styles.uploadButton}
              contentStyle={styles.buttonContent}
            >
              Select from Gallery
            </Button>
            
            <Button
              mode="outlined"
              icon="camera"
              onPress={takePhotoWithCamera}
              style={styles.uploadButton}
              contentStyle={styles.buttonContent}
            >
              Take Photo
            </Button>
          </View>
        </Card.Content>
      </Card>

      {/* Image Preview */}
      {selectedImage && (
        <Card style={styles.previewCard} elevation={4}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.previewTitle}>
              Selected Image
            </Text>
            <Surface style={styles.imageContainer} elevation={2}>
              <Image
                source={{ uri: selectedImage }}
                style={styles.previewImage}
                resizeMode="contain"
              />
            </Surface>
            
            <Button
              mode="contained"
              icon="brain"
              onPress={simulateUploadAndAnalysis}
              style={styles.analyzeButton}
              loading={uploading || analyzing}
              disabled={uploading || analyzing}
            >
              {uploading ? 'Uploading...' : analyzing ? 'Analyzing...' : 'Analyze Image'}
            </Button>
          </Card.Content>
        </Card>
      )}

      {/* Upload Progress */}
      {uploading && (
        <Card style={styles.progressCard} elevation={4}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.progressTitle}>
              Uploading Image
            </Text>
            <ProgressBar
              progress={uploadProgress}
              color={theme.colors.primary}
              style={styles.progressBar}
            />
            <Text variant="bodySmall" style={styles.progressText}>
              {Math.round(uploadProgress * 100)}% Complete
            </Text>
          </Card.Content>
        </Card>
      )}

      {/* Analysis Progress */}
      {analyzing && (
        <Card style={styles.progressCard} elevation={4}>
          <Card.Content>
            <Text variant="titleMedium" style={styles.progressTitle}>
              AI Analysis in Progress
            </Text>
            <ProgressBar
              progress={analysisProgress}
              color={theme.colors.secondary}
              style={styles.progressBar}
            />
            <Text variant="bodyMedium" style={styles.analysisStep}>
              {getAnalysisStep()}
            </Text>
            <Text variant="bodySmall" style={styles.progressText}>
              {Math.round(analysisProgress * 100)}% Complete
            </Text>
          </Card.Content>
        </Card>
      )}

      {/* Instructions */}
      <Card style={styles.instructionsCard} elevation={2}>
        <Card.Content>
          <Text variant="titleMedium" style={styles.instructionsTitle}>
            Instructions
          </Text>
          <View style={styles.instructionItem}>
            <MaterialCommunityIcons
              name="check-circle"
              size={20}
              color={theme.colors.success}
            />
            <Text variant="bodyMedium" style={styles.instructionText}>
              Ensure the X-ray image is clear and well-lit
            </Text>
          </View>
          <View style={styles.instructionItem}>
            <MaterialCommunityIcons
              name="check-circle"
              size={20}
              color={theme.colors.success}
            />
            <Text variant="bodyMedium" style={styles.instructionText}>
              Include the complete area of interest in the image
            </Text>
          </View>
          <View style={styles.instructionItem}>
            <MaterialCommunityIcons
              name="check-circle"
              size={20}
              color={theme.colors.success}
            />
            <Text variant="bodyMedium" style={styles.instructionText}>
              Avoid blurry or overexposed images for best results
            </Text>
          </View>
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
  uploadCard: {
    margin: 20,
    marginTop: -20,
    borderRadius: 16,
  },
  cardTitle: {
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  uploadButtons: {
    gap: 15,
  },
  uploadButton: {
    borderRadius: 8,
  },
  buttonContent: {
    paddingVertical: 8,
  },
  previewCard: {
    margin: 20,
    marginTop: 10,
    borderRadius: 16,
  },
  previewTitle: {
    fontWeight: 'bold',
    marginBottom: 15,
  },
  imageContainer: {
    borderRadius: 12,
    overflow: 'hidden',
    marginBottom: 20,
    backgroundColor: '#F5F5F5',
  },
  previewImage: {
    width: '100%',
    height: 200,
  },
  analyzeButton: {
    borderRadius: 8,
  },
  progressCard: {
    margin: 20,
    marginTop: 10,
    borderRadius: 16,
  },
  progressTitle: {
    fontWeight: 'bold',
    marginBottom: 15,
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    marginBottom: 10,
  },
  progressText: {
    textAlign: 'center',
    color: '#757575',
  },
  analysisStep: {
    textAlign: 'center',
    marginBottom: 10,
    fontWeight: '500',
  },
  instructionsCard: {
    margin: 20,
    marginTop: 10,
    borderRadius: 16,
  },
  instructionsTitle: {
    fontWeight: 'bold',
    marginBottom: 15,
  },
  instructionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  instructionText: {
    marginLeft: 10,
    flex: 1,
  },
});

export default UploadImageScreen; 