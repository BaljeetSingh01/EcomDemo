/**
 * Common auth button – white pill, dark text. Used for Sign In / Sign Up.
 */

import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { moderateScale, moderateScaleVertical, width } from '../utils/responsive';

type Props = {
  title: string;
  onPress: () => void;
  loading?: boolean;
};

export function AuthButton({ title, onPress, loading }: Props) {
  return (
    <TouchableOpacity style={styles.button} onPress={onPress} activeOpacity={0.8} disabled={loading}>
      {loading ? <ActivityIndicator color="#000" /> : <Text style={styles.buttonText}>{title}</Text>}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    height: moderateScaleVertical(52),
    borderRadius: moderateScale(50),
    backgroundColor: '#ffff',
    justifyContent: 'center',
    alignItems: 'center',
    width:width/2.8,
    alignSelf:'center',
  },
  buttonText: {
    fontSize: moderateScale(16),
    fontWeight: '700',
    color: '#000',
  },
});