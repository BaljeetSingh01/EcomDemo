/**
 * Product detail – fetches by id from API; image carousel, back/favorite, title, price, rating, color/size, description, reviews
 */

import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  NativeSyntheticEvent,
  NativeScrollEvent,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation, useRoute } from '@react-navigation/native';
import { useDispatch } from 'react-redux';
import { height, moderateScale, moderateScaleVertical, width } from '../utils/responsive';
import { apiget } from '../api/client';
import imagePath from '../constants/imagePath';
import { Rating } from '@kolking/react-native-rating';
import { addToCart } from '../store/cartSlice';

type Product = { id: number; title: string; price: number; images: string[]; description?: string };

const COLORS = [{ key: 'tan', hex: '#D4A574', label: 'Tan' }, { key: 'black', hex: '#000', label: 'Black' }, { key: 'coral', hex: '#E07878', label: 'Cream' }];
const SIZES = ['S', 'M', 'L'];

export function ProductDetailScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const route = useRoute();
  const dispatch = useDispatch();
  const id = (route.params as { id?: number })?.id;
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [color, setColor] = useState(0);
  const [size, setSize] = useState(1);
  const [imgIdx, setImgIdx] = useState(0);

  useEffect(() => {
    if (id == null) {
      setLoading(false);
      return;
    }
    setLoading(true);
    apiget<Product>(`/products/${id}`)
      .then(
        (data) => setProduct(data)
      )
      .catch(() => setProduct(null))
      .finally(() => setLoading(false));
  }, [id]); 

  if (loading) {
    return (
      <View style={[styles.container, styles.centered, { paddingTop: insets.top }]}>
        <ActivityIndicator size="large" color="#000" />
      </View>
    );
  }
  if (!product) {
    return (
      <View style={[styles.container, styles.centered, { paddingTop: insets.top }]}>
        <Text style={styles.error}>Product not found</Text>
      </View>
    );
  }


  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const idx = Math.round(e.nativeEvent.contentOffset.x / width);
    setImgIdx(idx);
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      
      <ScrollView style={styles.bottomScroll} contentContainerStyle={styles.bottomContent} showsVerticalScrollIndicator={false}>
      <View style={[styles.headerRow, styles.headerFixed]}>
        <TouchableOpacity onPress={() => navigation.goBack()} activeOpacity={0.7} hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
          <Image source={imagePath.back_arrow} />
        </TouchableOpacity>
        <TouchableOpacity activeOpacity={0.7}>
          <Image source={imagePath.heart} />
        </TouchableOpacity>
      </View>
        <View style={styles.topSection}>
        <View style={{...styles.imageWrap,top:-40}}>
          <FlatList
            data={product.images}
            horizontal
            pagingEnabled
            onMomentumScrollEnd={onScroll}
            ItemSeparatorComponent={()=><View style={{width:10}} />}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(_, i) => String(i)}
            renderItem={({ item }) => (
              
              <View>
                {/* <Image source={{ uri: item }} style={styles.mainImage} resizeMode="contain" /> */}
                <View style={{width:width-60,alignItems:'center',justifyContent:'center',height:height/2}}>
                  <Image source={{ uri: item }} style={styles.mainImage} />
                </View>
              </View>
            )}
          />
        </View>
        <View style={styles.dots}>
          {product.images.map((_, i) => (
            <View key={i} style={[styles.dot, i === imgIdx && styles.dotActive, i > 0 && { marginLeft: 8 }]} />
          ))}
        </View>
      </View>


        <View style={styles.darkCard}>
          <View style={styles.titleRow}>
            <Text style={styles.title}>{product.title}</Text>
            <Text style={styles.price}>$ {Number(product.price).toFixed(2)}</Text>
          </View>
          <View style={styles.ratingRow}>
            <Rating
              rating={4}
              maxRating={5}
              size={moderateScale(18)}
              disabled
              fillColor="#4ADE80"
              baseColor="#3A3A3C"
              scale={1}
              style={styles.starRating}
            />
            <Text style={styles.ratingCount}> (84) </Text>
          </View>
          <View style={styles.colorSizeOneLine}>
            <View style={styles.colorBlock}>
              <Text style={styles.label}>Color</Text>
              <View style={styles.colorRow}>
                {COLORS.map((c, i) => (
                  <TouchableOpacity key={c.key} style={[styles.colorSwatch, { backgroundColor: c.hex }, color === i && styles.colorSelected]} onPress={() => setColor(i)} />
                ))}
              </View>
            </View>
            <View style={styles.sizeBlock}>
              <Text style={styles.label}>Size</Text>
              <View style={styles.sizeRow}>
                {SIZES.map((s, i) => (
                  <TouchableOpacity key={s} style={[styles.sizeBtn, size === i && styles.sizeSelected]} onPress={() => setSize(i)}>
                    <Text style={[styles.sizeText, size === i && styles.sizeTextSelected]}>{s}</Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>
          </View>
          <TouchableOpacity style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>Description</Text>
            <Text style={styles.sectionArrow}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.sectionRow}>
            <Text style={styles.sectionTitle}>Reviews</Text>
            <Text style={styles.sectionArrow}>›</Text>
          </TouchableOpacity>
          <View style={[styles.addToCartBar, { paddingBottom: insets.bottom + 12 }]}>
        <TouchableOpacity
          style={styles.addToCartBtn}
          activeOpacity={0.8}
          onPress={() => {
            dispatch(addToCart({
              productId: product.id,
              title: product.title,
              price: product.price,
              images: product.images ?? [],
              size: SIZES[size],
              color: COLORS[color].label,
            }));
            (navigation as any).navigate('MainTabs', { screen: 'CartTab' });
          }}
        >
          <Text style={styles.addToCartIcon}>🛒</Text>
          <Text style={styles.addToCartText}>Add To Cart</Text>
        </TouchableOpacity>
      </View>
        </View>
      </ScrollView>

      
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f5f5f5' },
  centered: { justifyContent: 'center', alignItems: 'center' },
  error: { color: '#000', padding: 20 },
  topSection: {
    backgroundColor: '#f5f5f5',
    paddingHorizontal: width / 16,
    bottom:-20
    // paddingBottom: moderateScaleVertical(16),
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: moderateScaleVertical(8),
  },
  headerFixed: {
    paddingHorizontal: width / 16,
    backgroundColor: '#f5f5f5',
    zIndex: 10,
  },
  backBtn: {
    width: moderateScale(44),
    height: moderateScale(44),
    borderRadius: 22,
    backgroundColor: '#000',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backArrow: { color: '#fff', fontSize: moderateScale(20) },
  heartBtn: {
    width: moderateScale(44),
    height: moderateScale(44),
    borderRadius: 22,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  heartIcon: { fontSize: moderateScale(22), color: '#E07878' },
  imageWrap: { marginVertical: moderateScaleVertical(0), height: height/3 },
  imageSlide: { justifyContent: 'center', alignItems: 'center' },
  imageCircle: {
    width: width * 0.7,
    height: width * 0.7,
    borderRadius: (width * 0.7) / 2,
    backgroundColor: 'rgba(255,182,193,0.35)',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  mainImage: { width: width/2, height:'100%',alignSelf:'center' },
  dots: { flexDirection: 'row', justifyContent: 'center', marginTop: 8,top:-64 },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: 'rgba(0,0,0,0.35)',
  },
  dotActive: {
    width: 10,
    height: 10,
    borderRadius: 5,
    borderWidth: 2,
    borderColor: '#fff',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  bottomScroll: { flex: 1 },
  bottomContent: {
    // paddingHorizontal: width / 90,
    // bottom: moderateScaleVertical(-40),
  },
  darkCard: {
    backgroundColor: '#1a1a1a',
    borderTopLeftRadius: moderateScale(24),
    borderTopRightRadius: moderateScale(24),
    paddingHorizontal: moderateScale(20),
    paddingTop: moderateScaleVertical(24),
    paddingBottom: moderateScaleVertical(20),
    top:-40,
    flex:1,
    height:height
  },
  titleRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  title: {
    fontSize: moderateScale(22),
    fontWeight: '700',
    color: '#fff',
    flex: 1,
  },
  price: { fontSize: moderateScale(18), fontWeight: '600', color: '#fff' },
  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: moderateScaleVertical(16),
  },
  starRating: { marginRight: 8 },
  ratingCount: { fontSize: moderateScale(13), color: '#888' },
  colorSizeOneLine: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: moderateScaleVertical(20) },
  colorBlock: { flex: 1 },
  sizeBlock: { flex: 1, alignItems: 'flex-end' },
  label: { fontSize: moderateScale(13), color: '#888', marginBottom: 8 },
  colorRow: { flexDirection: 'row' },
  colorSwatch: {
    width: moderateScale(32),
    height: moderateScale(32),
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'transparent',
    marginRight: 12,
  },
  colorSelected: { borderColor: '#fff' },
  sizeRow: { flexDirection: 'row', justifyContent: 'flex-end' },
  sizeBtn: {
    paddingVertical: moderateScaleVertical(12),
    paddingHorizontal: moderateScale(28),
    borderRadius: 20,
    backgroundColor: '#2a2a2a',
    marginLeft: 12,
  },
  sizeSelected: { backgroundColor: '#fff' },
  sizeText: { fontSize: moderateScale(14), color: '#fff', fontWeight: '600' },
  sizeTextSelected: { color: '#000' },
  sectionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: moderateScaleVertical(14),
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a2a',
  },
  sectionTitle: {
    fontSize: moderateScale(16),
    fontWeight: '600',
    color: '#fff',
  },
  sectionArrow: { fontSize: moderateScale(20), color: '#888' },
  addToCartBar: {
    backgroundColor: '#1a1a1a',
    // paddingHorizontal: moderateScale(20),
    paddingTop: 16,
    width:width-10,
    alignSelf:'center',
  },
  addToCartBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
    borderTopLeftRadius: moderateScale(20),
    borderTopRightRadius: moderateScale(20),
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    paddingVertical: moderateScaleVertical(18),
    paddingHorizontal: moderateScale(24),
  },
  addToCartIcon: {
    fontSize: moderateScale(22),
    marginRight: 10,
    color: '#1a1a1a',
  },
  addToCartText: {
    fontSize: moderateScale(16),
    fontWeight: '600',
    color: '#1a1a1a',
  },
});
