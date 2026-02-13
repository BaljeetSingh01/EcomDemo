import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';
import { moderateScale, moderateScaleVertical, width } from '../utils/responsive';

export type ProductItemType = { id: number | string; title: string; price: number; images: string[] };

type Props = { item: ProductItemType,onPress: () => void };

export function ProductCard({ item, onPress }: Props) {
  const imageUri = item.images?.[0] ?? 'https://placehold.co/400';
  return (
    <TouchableOpacity style={[styles.card]} onPress={onPress}>
      <Image source={{ uri: imageUri }} style={styles.image} resizeMode="cover" />
      <View style={styles.footer}>
        <Text style={styles.name} numberOfLines={1}>{item.title}</Text>
        <Text style={styles.price}>$ {item.price}</Text>
      </View>
    </TouchableOpacity>
  );
}

const cardWidth = width * 0.38;
const styles = StyleSheet.create({
  card: {
    width: width/3,
    borderRadius: moderateScale(12),
    // backgroundColor: '#2a2a2a',
    overflow: 'hidden',
    marginRight: moderateScale(20),
  },
  image: { width: width/3, height: moderateScaleVertical(170), borderRadius: moderateScale(12) },
  footer: { padding: moderateScale(10) },
  name: { fontSize: moderateScale(14), color: '#fff', marginBottom: 2 },
  price: { fontSize: moderateScale(14), color: '#fff', fontWeight: '600' },
});
