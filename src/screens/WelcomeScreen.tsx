/**
 * Welcome – dark screen, logo, Get Started. Styling like responsive StyleSheet.
 */

import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { AuthStackParamList } from '../navigation/AuthStack';
import imagePath from '../constants/imagePath';
import { width, height, scale, moderateScaleVertical, moderateScale } from '../utils/responsive';

type Nav = NativeStackNavigationProp<AuthStackParamList, 'Splash'>;

export function WelcomeScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<Nav>();

  return (
    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <View style={styles.logoWrap}>
        <Image
          source={imagePath.welcome_logo}
          style={styles.logo}
          resizeMode="contain"
        />
      </View>
      <TouchableOpacity
        style={styles.button}
        onPress={() => navigation.navigate('Login')}
        activeOpacity={0.8}
      >
        <Text style={styles.buttonText}>Get Started</Text>
        <Image source={imagePath.arrow_right} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    width,
    alignContent:"center",
    alignItems:"center",
    justifyContent:"center",
  },
  logoWrap: {
    flex: 0.68,
    width,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: moderateScaleVertical(10),

  },
  logo: {
    height:height/1.6,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    alignSelf: 'center',
    backgroundColor: '#fff',
    borderRadius: moderateScale(50),
    paddingVertical: moderateScaleVertical(12),
    paddingHorizontal: moderateScale(28),
    width: width - moderateScale(48),

  },
  buttonText: {
    fontWeight: '600',
    color: '#000',
    fontSize: scale(17),
  },
});
