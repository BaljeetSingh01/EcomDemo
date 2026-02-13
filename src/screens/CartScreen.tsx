/**
 * Cart screen – list from Redux, order summary, proceed to checkout
 */

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
  ScrollView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useSelector, useDispatch } from 'react-redux';
import imagePath from '../constants/imagePath';
import { moderateScale } from '../utils/responsive';
import type { CartItem } from '../store/cartSlice';
import {
  incrementQuantity,
  decrementQuantity,
} from '../store/cartSlice';
import type { RootState } from '../store';

function CartItemRow({ item }: { item: CartItem }) {
  const dispatch = useDispatch();

  return (
    <View style={styles.card}>
      <TouchableOpacity style={styles.checkboxWrap}>
        <View style={[styles.checkbox, item.selected && styles.checkboxSelected]}>
          {item.selected && <Text style={styles.checkmark}>✓</Text>}
        </View>
      </TouchableOpacity>
      <View style={styles.cardContent}>
        <View style={styles.imageSection}>
          <View style={styles.imageCircleWrap}>
            <Image source={{ uri: item.image }} style={styles.productImage} />
          </View>
        </View>
        <View style={styles.details}>
          <Text style={styles.productTitle} numberOfLines={2}>{item.title}</Text>
          <Text style={styles.productPrice}>$ {Number(item.price).toFixed(2)}</Text>
          <View style={styles.sizeColorQtyRow}>
            <Text style={styles.variants}>Size: {item.size} | Color: {item.color}</Text>
            <View style={styles.quantityRow}>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => dispatch(decrementQuantity(item.id))}
              >
                <Text style={styles.qtyText}>-</Text>
              </TouchableOpacity>
              <Text style={styles.qtyValue}>{item.quantity}</Text>
              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => dispatch(incrementQuantity(item.id))}
              >
                <Text style={styles.qtyText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}

export function CartScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation();
  const items = useSelector((s: RootState) => s.cart.items);

  const selectedItems = items.filter((i) => i.selected);
  const productPrice = selectedItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const shipping = 0;
  const subtotal = productPrice + shipping;

  const onBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
    } else {
      (navigation as any).navigate('HomeTab');
    }
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onBack} hitSlop={{ top: 12, bottom: 12, left: 12, right: 12 }}>
          <View >
            <Image source={imagePath.back_arrow} />
          </View>
        </TouchableOpacity>
        <Text style={styles.title}>Your Cart</Text>
        <View style={styles.headerRight} />
      </View>

      {items.length === 0 ? (
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyText}>Your cart is empty</Text>
        </View>
      ) : (
        <>
          <ScrollView
            style={styles.list}
            contentContainerStyle={[styles.listContent, { paddingBottom: 24 }]}
            showsVerticalScrollIndicator={false}
          >
            {items.map((item) => (
              <CartItemRow key={item.id} item={item} />
            ))}
          </ScrollView>

          <View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Product price</Text>
              <Text style={styles.summaryValue}>${productPrice.toFixed(0)}</Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Shipping</Text>
              <Text style={styles.summaryValue}>Freeship</Text>
            </View>
            <View style={[styles.summaryRow, styles.subtotalRow]}>
              <Text style={styles.subtotalLabel}>Subtotal</Text>
              <Text style={styles.subtotalValue}>${subtotal.toFixed(0)}</Text>
            </View>
            <TouchableOpacity style={styles.checkoutBtn} activeOpacity={0.8}>
              <Text style={styles.checkoutText}>Proceed to checkout</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backBtn: {
    width: moderateScale(44),
    height: moderateScale(44),
    borderRadius: 22,
    backgroundColor: '#2a2a2a',
    justifyContent: 'center',
    alignItems: 'center',
  },
  backArrow: { tintColor: '#fff' },
  title: {
    fontSize: moderateScale(18),
    fontWeight: '700',
    color: '#fff',
  },
  headerRight: { width: moderateScale(44) },
  emptyWrap: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#888',
  },
  list: { flex: 1 },
  listContent: { paddingHorizontal: 16, paddingTop: 8 },
  card: {
    backgroundColor: '#1A1A1A',
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 20,
    borderTopRightRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 14,
    overflow: 'hidden',
    // minHeight: 100,
  },
  checkboxWrap: {
    position: 'absolute',
    top: 12,
    right: 12,
    zIndex: 1,
  },
  checkbox: {
    width: 24,
    height: 24,
    borderRadius: 6,
    borderWidth: 2,
    borderColor: '#555',
    justifyContent: 'center',
    alignItems: 'center',
  },
  checkboxSelected: {
    backgroundColor: '#4CAF50',
    borderColor: '#4CAF50',
  },
  checkmark: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '700',
  },
  cardContent: {
    flex: 1,
    flexDirection: 'row',
  },
  imageSection: {
    width: 110,
    minHeight: 120,
    backgroundColor: '#fff',
    borderTopLeftRadius: 24,
    borderBottomLeftRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 8,
  },
  imageCircleWrap: {
    width: 88,
    height: 88,
    borderRadius: 44,
    overflow: 'hidden',
    backgroundColor: '#f0f0f0',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  details: {
    flex: 1,
    marginLeft: 14,
    paddingVertical: 14,
    paddingRight: 36,
    justifyContent: 'space-between',
  },
  productTitle: {
    fontSize: moderateScale(14),
    fontWeight: '700',
    color: '#fff',
  },
  productPrice: {
    fontSize: moderateScale(16),
    fontWeight: '800',
    color: '#fff',
  },
  sizeColorQtyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  variants: {
    fontSize: moderateScale(13),
    color: '#fff',
    opacity: 0.9,
  },
  quantityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
    borderRadius: 20,
    paddingVertical: 4,
    paddingHorizontal: 4,
    alignSelf:"flex-end",
    marginLeft:moderateScale(50)
  },
  qtyBtn: {
    width: 28,
    height: 28,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: '600',
  },
  qtyValue: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
    minWidth: 20,
    textAlign: 'center',
  },
  footer: {
    backgroundColor: '#1a1a1a',
    paddingHorizontal: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#2a2a2a',
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: '#2a2a2a',
  },
  summaryLabel: { fontSize: 14, color: '#888' },
  summaryValue: { fontSize: 14, color: '#fff', fontWeight: '500' },
  subtotalRow: {
    borderBottomWidth: 0,
    paddingTop: 4,
    marginBottom: 16,
  },
  subtotalLabel: { fontSize: 16, color: '#fff', fontWeight: '600' },
  subtotalValue: { fontSize: 16, color: '#fff', fontWeight: '700' },
  checkoutBtn: {
    backgroundColor: '#fff',
    borderRadius: 28,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkoutText: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1f2937',
  },
});
