import React from 'react';
import { View, Text, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DashboardScreen({ navigation }) {
  const handleSubmitReport = () => {
    Alert.alert('Coming Soon', 'Submit Report feature will be available soon!');
  };

  const handleTrackReports = () => {
    Alert.alert('Coming Soon', 'Track Reports feature will be available soon!');
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', onPress: () => navigation.navigate('Login') }
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-1 px-6">
        {/* Header */}
        <View className="pt-6 pb-8">
          <Text className="text-2xl font-bold text-gray-900 mb-2">
            Welcome to Civic Issues
          </Text>
          <Text className="text-gray-600">
            Report and track civic issues in your community
          </Text>
        </View>

        {/* Main Actions */}
        <View className="space-y-4">
          <TouchableOpacity
            onPress={handleSubmitReport}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
          >
            <View className="flex-row items-center">
              <View className="w-12 h-12 bg-blue-100 rounded-full items-center justify-center mr-4">
                <Text className="text-blue-600 text-xl font-bold">📝</Text>
              </View>
              <View className="flex-1">
                <Text className="text-lg font-semibold text-gray-900 mb-1">
                  Submit Report
                </Text>
                <Text className="text-gray-600">
                  Report a new civic issue in your area
                </Text>
              </View>
            </View>
          </TouchableOpacity>

          <TouchableOpacity
            onPress={handleTrackReports}
            className="bg-white rounded-xl p-6 shadow-sm border border-gray-100"
          >
            <View className="flex-row items-center">
              <View className="w-12 h-12 bg-green-100 rounded-full items-center justify-center mr-4">
                <Text className="text-green-600 text-xl font-bold">📊</Text>
              </View>
              <View className="flex-1">
                <Text className="text-lg font-semibold text-gray-900 mb-1">
                  Track My Reports
                </Text>
                <Text className="text-gray-600">
                  View status of your submitted reports
                </Text>
              </View>
            </View>
          </TouchableOpacity>
        </View>

        {/* Logout Button */}
        <View className="mt-auto pb-6">
          <TouchableOpacity
            onPress={handleLogout}
            className="bg-red-50 border border-red-200 rounded-lg py-3"
          >
            <Text className="text-red-600 text-center font-medium">
              Logout
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}
