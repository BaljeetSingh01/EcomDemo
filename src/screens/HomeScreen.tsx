/**
 * Home – Stylinx layout: header, categories, promo, feature products (from API)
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
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { moderateScale, moderateScaleVertical, width } from '../utils/responsive';
import { CategoryItem, ProductCard, PromoBanner } from '../components';
import { apiget } from '../api/client';
import PromoCarousel from '../components/PromoBanner';
import imagePath from '../constants/imagePath';
import { useNavigation } from '@react-navigation/native';

type ApiCategory = { id: number; name: string; image: string };
type ApiProduct = { id: number; title: string; price: number; images: string[] };

export function HomeScreen() {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const [categories, setCategories] = useState<ApiCategory[]>([]);
  const [category, setCategory] = useState<string | null>(null);
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiget<ApiCategory[]>('/categories')
      .then((list) => {
        console.log('API categories:', list);
        const data = list ?? [];
        setCategories(data);

      })
      .catch(() => setCategories([]));
  }, []);

  useEffect(() => {
    apiget<ApiProduct[]>('/products')
      .then((list) => {
        console.log('API products:', list);
        setProducts(list.slice(1));
      })
      .catch(() => setProducts([]))
      .finally(() => setLoading(false));
  }, []);

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.header}>Stylinx</Text>

      <ScrollView showsVerticalScrollIndicator={false} style={styles.scroll}>
        <FlatList
          data={categories}
          horizontal
          keyExtractor={(c) => String(c.id)}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContent}
          renderItem={({ item: c }) => (
            <CategoryItem item={c} selected={category === String(c.id)} onPress={() => setCategory(String(c.id))} />
          )}
        />

<PromoCarousel
  data={[
    {
      id: '1',
      title: 'Autumn Collection 2021',
      imageUri: 'https://picsum.photos/600/320?random=1',
    },
    {
      id: '2',
      title: 'Winter Collection 2022',
      imageUri: 'https://picsum.photos/600/320?random=2',
    },
    {
      id: '3',
      title: 'Spring Collection 2023',
      imageUri: 'https://picsum.photos/600/320?random=3',
    },
  ]}
/>

        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>Feature Products</Text>
          <TouchableOpacity><Text style={styles.showAll}>Show all</Text></TouchableOpacity>
        </View>
        <FlatList
          data={products}
          horizontal
          keyExtractor={(p) => String(p.id)}
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.productsContent}
          renderItem={({ item: p }) => (
            <ProductCard item={p} onPress={() => navigation.navigate('ProductDetail', { id: p.id })} />
          )}
        />

        {/* <View style={styles.newCollectionBanner}> */}
          {/* <View style={styles.newCollectionLeft}>
            <Text style={styles.newCollectionTag}>NEW COLLECTION</Text>
            <Text style={styles.newCollectionTitle}>HANG OUT {'\n'}& PARTY</Text>
          </View> */}
          <Image
            source={imagePath.banner2}
            style={styles.banner2}
            resizeMode="cover"
          />
        {/* </View> */}

      </ScrollView>

      {loading && (
        <View style={styles.loadingOverlay}>
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#000" />
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#1e1e1e' },
  scroll: { flex: 1 },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  loadingBox: {
    height: moderateScaleVertical(100),
    width: moderateScale(100),
    backgroundColor: '#fff',
    borderRadius: moderateScale(10),
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: { fontSize: moderateScale(24), fontWeight: '700', color: '#fff', textAlign: 'center',
     marginBottom: moderateScaleVertical(36) },
  categoriesContent: {
    marginBottom: moderateScaleVertical(30),
    // flexGrow: 1,
    // justifyContent: 'space-evenly',
  },
  bannerWrap: { paddingHorizontal: width / 16, marginBottom: moderateScaleVertical(24) },
  sectionHead: { marginTop: moderateScaleVertical(24),flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: width / 16, marginBottom: moderateScaleVertical(22) },
  sectionTitle: { fontSize: moderateScale(18), fontWeight: '700', color: '#fff' },
  showAll: { fontSize: moderateScale(13), color: '#fff' },
  loadingWrap: { paddingVertical: moderateScaleVertical(24), alignItems: 'center' },
  productsContent: { paddingHorizontal: moderateScale(26), paddingBottom: moderateScaleVertical(24) },
  newCollectionBanner: {
    marginHorizontal: width / 16,
    marginBottom: moderateScaleVertical(32),
    height: moderateScaleVertical(158),
    borderRadius: moderateScale(16),
    // backgroundColor: '#2a2a2a',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    overflow: 'hidden',
    paddingHorizontal: moderateScale(20),
  },
  newCollectionLeft: {},
  newCollectionTag: { fontSize: moderateScale(11), color: '#888', letterSpacing: 1, marginBottom: 4 },
  newCollectionTitle: { fontSize: moderateScale(20), fontWeight: '400', color: '#fff', },
  banner2:{width:  width,height:moderateScaleVertical(158),marginBottom:moderateScaleVertical(40),backgroundColor:'#888'}
    
});
