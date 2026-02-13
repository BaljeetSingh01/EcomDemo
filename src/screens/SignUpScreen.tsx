/**
 * Sign up – dark theme, Create your account, underline inputs, SIGN UP button
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../navigation/AuthStack';
import auth from '@react-native-firebase/auth';
import { width, moderateScale, moderateScaleVertical } from '../utils/responsive';
import { AuthButton, AuthInput } from '../components';

type Nav = NativeStackNavigationProp<AuthStackParamList, 'SignUp'>;

export function SignUpScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<Nav>();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (!email.trim() || !password) {
      Alert.alert('Error', 'Enter email and password');
      return;
    }
    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }
    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters');
      return;
    }
    setLoading(true);
    try {
     await auth().createUserWithEmailAndPassword(email.trim(), password);
      // if (name.trim()) await user.updateProfile({ displayName: name.trim() });
    } catch (e: unknown) {
      Alert.alert('Sign up failed', e instanceof Error ? e.message : 'Sign up failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
        <View style={styles.content}>
          <Text style={styles.titleLine}>Create</Text>
          <Text style={styles.titleAccent}>your account</Text>

          <AuthInput placeholder="Enter your name" value={name} onChangeText={setName}  />
          <AuthInput placeholder="Email address" value={email} onChangeText={setEmail} keyboardType="email-address" />
          <AuthInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />
          <AuthInput placeholder="Confirm password" value={confirmPassword} onChangeText={setConfirmPassword} secureTextEntry />

          <View style={styles.buttonWrap}>
            <AuthButton title="SIGN UP" onPress={handleSignUp} loading={loading} />
          </View>

         
        </View>
      <View style={styles.footer}>
            <Text style={styles.footerText}>Already have account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.link}>Log In</Text>
            </TouchableOpacity>
          </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0d0d0d' },
  scrollContent: { flexGrow: 1, paddingVertical: moderateScaleVertical(24) },
  content: { flex:0.9, paddingHorizontal: width / 16, paddingTop: moderateScaleVertical(24) },
  titleLine: { fontSize: moderateScale(28), fontWeight: '500', color: '#fff', marginBottom: moderateScaleVertical(4) },
  titleAccent: {
    fontSize: moderateScale(28),
    fontWeight: '500',
    color: '#fff',
    marginBottom: moderateScaleVertical(40),
  },
  buttonWrap: { marginTop: moderateScaleVertical(32) },
  footer: {flex:0.1, flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: moderateScaleVertical(40) },
  footerText: { fontSize: moderateScale(15), color: '#fff' },
  link: { fontSize: moderateScale(15), fontWeight: '600', color: '#fff', textDecorationLine: 'underline' },
});
