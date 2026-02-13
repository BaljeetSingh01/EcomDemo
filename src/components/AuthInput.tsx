/**
 * Common auth input – dark theme, underline only. Used for Login / Sign Up.
 */

import React from 'react';
import { TextInput, StyleSheet, TextInputProps } from 'react-native';
import { moderateScale, moderateScaleVertical } from '../utils/responsive';

type Props = TextInputProps & {
  placeholder: string;
  value: string;
  onChangeText: (text: string) => void;
};

export function AuthInput({ placeholder, value, onChangeText, secureTextEntry, keyboardType, autoCapitalize, style, ...rest }: Props) {
  return (
    <TextInput
      style={[styles.input, style]}
      placeholder={placeholder}
      placeholderTextColor="#888"
      value={value}
      onChangeText={onChangeText}
      secureTextEntry={secureTextEntry}
      keyboardType={keyboardType}

    />
  );
}

const styles = StyleSheet.create({
  input: {
    borderBottomWidth: 1,
    borderBottomColor: '#444',
    paddingVertical: moderateScaleVertical(14),
    fontSize: moderateScale(16),
    color: '#fff',
    marginBottom: moderateScaleVertical(24),
  },
});
