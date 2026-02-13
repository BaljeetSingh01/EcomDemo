/**
 * Login – dark theme, underline inputs, LOG IN button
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

type Nav = NativeStackNavigationProp<AuthStackParamList, 'Login'>;

export function LoginScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<Nav>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      Alert.alert('Error', 'Enter email and password');
      return;
    }
    setLoading(true);
    try {
      await auth().signInWithEmailAndPassword(email.trim(), password);
    } catch (e: unknown) {
      Alert.alert('Login failed', e instanceof Error ? e.message : 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <View style={{flex:0.96,}}>
        
     
      <View style={styles.content}>
        <Text style={styles.titleLine}>Log into</Text>
        <Text style={styles.titleBold}>your account</Text>

        <AuthInput placeholder="Email address" value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />
        <AuthInput placeholder="Password" value={password} onChangeText={setPassword} secureTextEntry />


        <View style={styles.buttonWrap}>
          <AuthButton title="SIGN IN" onPress={handleLogin} loading={loading} />
        </View>
        </View>
        <View style={styles.footer}>
          <Text style={styles.footerText}>Don't have an account? </Text>
          <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
            <Text style={styles.link}>Sign Up</Text>
          </TouchableOpacity>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#0d0d0d' },
  content: {
    flex: 1,
    paddingHorizontal: width / 16,
    paddingTop: moderateScaleVertical(40),
  },
  titleLine: { fontSize: moderateScale(28), color: '#fff', marginBottom: moderateScaleVertical(4) ,fontWeight:'500'},
  titleBold: { fontSize: moderateScale(28), color: '#fff', marginBottom: moderateScaleVertical(48) ,fontWeight:'500'},
  forgot: { fontSize: moderateScale(14), color: '#888', textAlign: 'right', marginBottom: moderateScaleVertical(32) },
  buttonWrap: { marginTop: moderateScaleVertical(80) },
  footer: { flexDirection: 'row', justifyContent: 'center', alignItems: 'center', marginTop: moderateScaleVertical(40) },
  footerText: { fontSize: moderateScale(15), color: '#fff' },
  link: { fontSize: moderateScale(15), color: '#fff', fontWeight: '600',borderBottomWidth:1,borderBottomColor:'#fff' },
});
