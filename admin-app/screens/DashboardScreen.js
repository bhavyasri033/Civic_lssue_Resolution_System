import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function DashboardScreen({ navigation }) {
  const [reports] = useState([
    {
      id: 1,
      issueType: 'Road Repair',
      location: 'Main Street & 1st Ave',
      status: 'In Progress',
      priority: 'High',
      date: '2024-01-15',
      description: 'Large pothole causing traffic issues'
    },
    {
      id: 2,
      issueType: 'Street Light',
      location: 'Oak Street',
      status: 'Pending',
      priority: 'Medium',
      date: '2024-01-14',
      description: 'Street light not working at night'
    },
    {
      id: 3,
      issueType: 'Garbage Collection',
      location: 'Park Avenue',
      status: 'Completed',
      priority: 'Low',
      date: '2024-01-13',
      description: 'Missed garbage pickup'
    },
    {
      id: 4,
      issueType: 'Water Leak',
      location: 'Elm Street',
      status: 'In Progress',
      priority: 'High',
      date: '2024-01-12',
      description: 'Water main leak reported'
    },
    {
      id: 5,
      issueType: 'Traffic Signal',
      location: 'Broadway & 5th St',
      status: 'Pending',
      priority: 'Medium',
      date: '2024-01-11',
      description: 'Traffic light timing issue'
    }
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'In Progress': return 'bg-blue-100 text-blue-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleAction = (reportId, action) => {
    Alert.alert('Action Taken', `${action} for Report #${reportId}`);
  };

  const handleLogout = () => {
    Alert.alert('Logout', 'Are you sure you want to logout?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Logout', onPress: () => navigation.navigate('Login') }
    ]);
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <View className="flex-1">
        {/* Header */}
        <View className="px-6 pt-6 pb-4 bg-white border-b border-slate-200">
          <Text className="text-2xl font-bold text-slate-900 mb-1">
            Civic Issues Dashboard
          </Text>
          <Text className="text-slate-600">
            Manage and track civic issue reports
          </Text>
        </View>

        {/* Stats */}
        <View className="px-6 py-4 bg-white border-b border-slate-200">
          <View className="flex-row justify-between">
            <View className="items-center">
              <Text className="text-2xl font-bold text-slate-900">5</Text>
              <Text className="text-slate-600 text-sm">Total Reports</Text>
            </View>
            <View className="items-center">
              <Text className="text-2xl font-bold text-blue-600">2</Text>
              <Text className="text-slate-600 text-sm">In Progress</Text>
            </View>
            <View className="items-center">
              <Text className="text-2xl font-bold text-yellow-600">2</Text>
              <Text className="text-slate-600 text-sm">Pending</Text>
            </View>
            <View className="items-center">
              <Text className="text-2xl font-bold text-green-600">1</Text>
              <Text className="text-slate-600 text-sm">Completed</Text>
            </View>
          </View>
        </View>

        {/* Reports List */}
        <ScrollView className="flex-1 px-6 py-4">
          <Text className="text-lg font-semibold text-slate-900 mb-4">
            Recent Reports
          </Text>
          
          {reports.map((report) => (
            <View key={report.id} className="bg-white rounded-lg p-4 mb-4 shadow-sm border border-slate-200">
              <View className="flex-row justify-between items-start mb-2">
                <Text className="text-lg font-semibold text-slate-900 flex-1">
                  {report.issueType}
                </Text>
                <View className={`px-2 py-1 rounded-full ${getStatusColor(report.status)}`}>
                  <Text className="text-xs font-medium">{report.status}</Text>
                </View>
              </View>
              
              <Text className="text-slate-600 mb-2">📍 {report.location}</Text>
              <Text className="text-slate-700 mb-3">{report.description}</Text>
              
              <View className="flex-row justify-between items-center mb-3">
                <View className={`px-2 py-1 rounded-full ${getPriorityColor(report.priority)}`}>
                  <Text className="text-xs font-medium">{report.priority} Priority</Text>
                </View>
                <Text className="text-slate-500 text-sm">{report.date}</Text>
              </View>
              
              <View className="flex-row space-x-2">
                <TouchableOpacity
                  onPress={() => handleAction(report.id, 'Update Status')}
                  className="flex-1 bg-blue-600 rounded-lg py-2"
                >
                  <Text className="text-white text-center font-medium">Update</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => handleAction(report.id, 'Assign')}
                  className="flex-1 bg-slate-600 rounded-lg py-2"
                >
                  <Text className="text-white text-center font-medium">Assign</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </ScrollView>

        {/* Logout Button */}
        <View className="px-6 pb-6 bg-white border-t border-slate-200">
          <TouchableOpacity
            onPress={handleLogout}
            className="bg-red-50 border border-red-200 rounded-lg py-3 mt-4"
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
