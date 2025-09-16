import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, Alert, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    // Hardcoded admin credentials
    if (email === 'admin@city.gov' && password === 'admin123') {
      Alert.alert('Success', 'Login successful!', [
        { text: 'OK', onPress: () => navigation.navigate('Dashboard') }
      ]);
    } else {
      Alert.alert('Error', 'Invalid credentials. Use admin@city.gov / admin123');
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-slate-50">
      <KeyboardAvoidingView 
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        <View className="flex-1 px-6 justify-center">
          <View className="mb-8">
            <Text className="text-3xl font-bold text-slate-900 text-center mb-2">
              Administrator Portal
            </Text>
            <Text className="text-slate-600 text-center">
              Access the civic issue management system
            </Text>
          </View>

          <View className="space-y-4">
            <View>
              <Text className="text-slate-700 font-medium mb-2">Email</Text>
              <TextInput
                className="border border-slate-300 rounded-lg px-4 py-3 bg-white text-slate-900"
                placeholder="admin@city.gov"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
              />
            </View>

            <View>
              <Text className="text-slate-700 font-medium mb-2">Password</Text>
              <TextInput
                className="border border-slate-300 rounded-lg px-4 py-3 bg-white text-slate-900"
                placeholder="admin123"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>

            <TouchableOpacity
              onPress={handleLogin}
              className="bg-slate-700 rounded-lg py-4 mt-6"
            >
              <Text className="text-white text-center font-semibold text-lg">
                Sign In
              </Text>
            </TouchableOpacity>

            <View className="mt-4 p-4 bg-blue-50 rounded-lg">
              <Text className="text-blue-800 text-sm text-center">
                Demo Credentials:{'\n'}
                Email: admin@city.gov{'\n'}
                Password: admin123
              </Text>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
