import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useTheme } from 'react-native-paper';

import DashboardScreen from '../screens/DashboardScreen';
import UploadImageScreen from '../screens/UploadImageScreen';
import ReportsScreen from '../screens/ReportsScreen';
import AnalyticsScreen from '../screens/AnalyticsScreen';
import PatientRecordsScreen from '../screens/PatientRecordsScreen';
import AnalysisResultScreen from '../screens/AnalysisResultScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

const UploadStack = () => {
  const theme = useTheme();
  
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="UploadImage" component={UploadImageScreen} />
      <Stack.Screen name="AnalysisResult" component={AnalysisResultScreen} />
    </Stack.Navigator>
  );
};

const MainNavigator: React.FC = () => {
  const theme = useTheme();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof MaterialCommunityIcons.glyphMap;

          switch (route.name) {
            case 'Dashboard':
              iconName = 'view-dashboard';
              break;
            case 'Upload Image':
              iconName = 'cloud-upload';
              break;
            case 'Reports':
              iconName = 'file-document-plus';
              break;
            case 'Analytics':
              iconName = 'chart-line';
              break;
            case 'Patient Records':
              iconName = 'account-group';
              break;
            default:
              iconName = 'view-dashboard';
          }

          return (
            <MaterialCommunityIcons
              name={iconName}
              size={size}
              color={focused ? theme.colors.primary : color}
            />
          );
        },
        tabBarActiveTintColor: theme.colors.primary,
        tabBarInactiveTintColor: theme.colors.onSurfaceVariant,
        tabBarStyle: {
          backgroundColor: theme.colors.surface,
          borderTopColor: theme.colors.outlineVariant,
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
        headerStyle: {
          backgroundColor: theme.colors.primary,
        },
        headerTintColor: theme.colors.onPrimary,
        headerTitleStyle: {
          fontWeight: 'bold',
        },
      })}
    >
      <Tab.Screen 
        name="Dashboard" 
        component={DashboardScreen}
        options={{
          title: 'Dashboard',
        }}
      />
      <Tab.Screen 
        name="Upload Image" 
        component={UploadStack}
        options={{
          title: 'Upload Image',
        }}
      />
      <Tab.Screen 
        name="Reports" 
        component={ReportsScreen}
        options={{
          title: 'Reports',
        }}
      />
      <Tab.Screen 
        name="Analytics" 
        component={AnalyticsScreen}
        options={{
          title: 'Analytics',
        }}
      />
      <Tab.Screen 
        name="Patient Records" 
        component={PatientRecordsScreen}
        options={{
          title: 'Patient Records',
        }}
      />
    </Tab.Navigator>
  );
};

export default MainNavigator; 