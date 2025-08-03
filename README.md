# Scanalyze - Medical X-Ray Analysis App

A comprehensive React Native mobile application for medical X-ray analysis and diagnostic assistance, built with modern mobile development technologies.

## 🏥 Features

### 🔐 Authentication System
- Professional doctor login interface
- Secure authentication with medical branding
- Automatic token management and state persistence

### 📱 Mobile-First Design
- Professional medical UI using React Native Paper components
- Clean, intuitive interface optimized for mobile devices
- Medical-grade styling with professional color scheme

### 📸 Image Upload Capabilities
- **Gallery Selection**: Choose X-ray images from device storage
- **Camera Capture**: Take photos directly with device camera
- **Image Preview**: Display selected images before analysis
- **Progress Tracking**: Real-time upload and analysis progress

### 🧠 AI Analysis Simulation
- Step-by-step progress with visual indicators
- Realistic analysis simulation with medical terminology
- Professional results presentation

### 📊 Comprehensive Results
- **Tabbed Interface**: Overview, Detailed Findings, and Correlator insights
- **Visual Indicators**: Color-coded findings with confidence levels
- **Medical Data**: Comprehensive analysis with recommendations
- **Professional Layout**: Clean, medical-grade result presentation

### 🛠 Technical Implementation
- React Native + Expo for cross-platform compatibility
- TypeScript for type safety
- React Navigation for smooth screen transitions
- Proper permissions for camera and photo library access

## 📁 Project Structure

```
src/
├── navigation/
│   └── MainNavigator.tsx          # Main navigation with bottom tabs
├── screens/
│   ├── LoginScreen.tsx            # Doctor authentication screen
│   ├── DashboardScreen.tsx        # Main dashboard with statistics
│   ├── UploadImageScreen.tsx      # Image upload and camera capture
│   ├── AnalysisResultScreen.tsx   # Comprehensive analysis results
│   ├── ReportsScreen.tsx          # Past reports and findings
│   ├── AnalyticsScreen.tsx        # Performance analytics and charts
│   └── PatientRecordsScreen.tsx   # Patient management
└── theme/
    └── theme.ts                   # Medical-themed color scheme
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator (for iOS development)
- Android Studio (for Android development)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd scanalyze
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm start
   # or
   yarn start
   ```

4. **Run on device/simulator**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go app on your device

## 📱 App Sections

### 1. Dashboard
- Welcome section with doctor information
- Quick action buttons for new scans and reports
- Statistics cards showing total scans, monthly counts, pending cases, and completed analyses
- Recent scans list with patient information and findings

### 2. Upload Image
- Two upload options: Gallery selection and Camera capture
- Image preview before analysis
- Real-time progress tracking for upload and AI analysis
- Professional instructions for optimal image quality

### 3. Analysis Results
- **Overview Tab**: Patient information, analysis summary, and analyzed image
- **Detailed Findings Tab**: Comprehensive findings with severity levels, confidence scores, and recommendations
- **Correlator Tab**: Differential diagnosis, risk factors, next steps, and similar cases

### 4. Reports
- Searchable list of past analysis reports
- Filter by status (All, Completed, Pending, Abnormal)
- Quick actions to view, share, or download reports as PDF

### 5. Analytics
- Performance overview with key metrics
- Scan types distribution charts
- Findings distribution with severity breakdown
- Monthly trends and accuracy improvements
- Key insights and recommendations

### 6. Patient Records
- Comprehensive patient management system
- Patient profiles with medical history
- Search and filter functionality
- Quick actions for viewing profiles, history, and new scans

## 🎨 Design Features

- **Medical Color Scheme**: Professional blues and whites with appropriate accent colors
- **Responsive Design**: Optimized for various screen sizes
- **Accessibility**: High contrast and readable typography
- **Modern UI**: Material Design principles with medical aesthetics
- **Smooth Animations**: Professional transitions and loading states

## 🔧 Technical Stack

- **Framework**: React Native with Expo
- **Language**: TypeScript
- **UI Library**: React Native Paper
- **Navigation**: React Navigation (Stack + Bottom Tabs)
- **Icons**: Material Community Icons
- **Image Handling**: Expo Image Picker & Camera
- **Styling**: StyleSheet with theme system
- **Gradients**: Expo Linear Gradient

## 📋 Demo Credentials

For testing purposes, use any email and password combination:
- Email: Any valid email format (e.g., `doctor@hospital.com`)
- Password: Minimum 6 characters (e.g., `password123`)

## 🔒 Permissions

The app requires the following permissions:
- Camera access for taking photos
- Photo library access for selecting images
- These permissions are requested at runtime when needed

## 🚀 Deployment

### Building for Production

1. **Configure app.json** with your app details
2. **Build for platforms**:
   ```bash
   # For iOS
   expo build:ios
   
   # For Android
   expo build:android
   ```

### Publishing Updates

```bash
expo publish
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔮 Future Enhancements

- Real AI integration for actual X-ray analysis
- Cloud storage for patient data
- Multi-language support
- Advanced reporting features
- Integration with hospital systems
- Telemedicine capabilities

---

**Note**: This is a demonstration application. For actual medical use, ensure compliance with healthcare regulations and implement proper security measures. 