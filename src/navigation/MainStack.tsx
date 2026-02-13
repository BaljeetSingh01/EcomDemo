/**
 * Main stack – tabs (Home, Search, Cart, Profile) + ProductDetail screen
 */

import React from 'react';
import { View, Image, StyleSheet } from 'react-native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  HomeScreen,
  SearchScreen,
  CartScreen,
  ProfileScreen,
  ProductDetailScreen,
} from '../screens';
import imagePath from '../constants/imagePath';

export type MainStackParamList = {
  MainTabs: undefined;
  ProductDetail: { id: number; product?: any };
};

const ACTIVE_COLOR = '#FFFFFF';
const INACTIVE_COLOR = '#9AA0A6';
const TAB_BAR_BG = '#202124';

const TAB_ICON_SIZE = 22;

const Tab = createBottomTabNavigator();

function TabIcon({
  source,
  activeSource,
  focused,
}: {
  source: number;
  activeSource?: number;
  focused: boolean;
}) {
  const imgSource = (focused && activeSource) ? activeSource : source;
  const tint = focused ? ACTIVE_COLOR : INACTIVE_COLOR;
  return (
    <View style={styles.iconWrap}>
      <Image
        source={imgSource}
        style={[
          styles.tabIcon,
          {
            width: TAB_ICON_SIZE,
            height: TAB_ICON_SIZE,
            tintColor: (focused && activeSource) ? undefined : tint,
          },
        ]}
        resizeMode="contain"
      />
    </View>
  );
}

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarActiveTintColor: ACTIVE_COLOR,
        tabBarInactiveTintColor: INACTIVE_COLOR,
        tabBarStyle: styles.tabBar,
        tabBarBackground: () => <View style={styles.tabBarBackground} />,
      }}
    >
      <Tab.Screen
        name="HomeTab"
        component={HomeScreen}
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }) => (
            <TabIcon
              source={imagePath.tab_home}
              focused={focused}
            />
          ),
        }}
      />
      <Tab.Screen
        name="SearchTab"
        component={SearchScreen}
        options={{
          title: 'Search',
          tabBarIcon: ({ focused }) => (
            <TabIcon
              source={imagePath.tab_search}
              focused={focused}
            />
          ),
        }}
      />
      <Tab.Screen
        name="CartTab"
        component={CartScreen}
        options={{
          title: 'Cart',
          tabBarIcon: ({ focused }) => (
            <TabIcon
              source={imagePath.tab_cart}
              focused={focused}
            />
          ),
        }}
      />
      <Tab.Screen
        name="ProfileTab"
        component={ProfileScreen}
        options={{
          title: 'Profile',
          tabBarIcon: ({ focused }) => (
            <TabIcon
              source={imagePath.tab_profile}
              focused={focused}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: 'black',
    borderTopWidth: 0,
    elevation: 0,
    shadowOpacity: 0,
    // height: 56,
  },
  tabBarBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: TAB_BAR_BG,
    borderTopLeftRadius: 16,
    borderTopRightRadius: 16,
  },
  iconWrap: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabIcon: {
    opacity: 1,
  },
  activeLine: {
    position: 'absolute',
    bottom: -6,
    width: 24,
    height: 2,
    borderRadius: 1,
    backgroundColor: ACTIVE_COLOR,
  },
});

const Stack = createNativeStackNavigator<MainStackParamList>();

export function MainStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={MainTabs} />
      <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />
    </Stack.Navigator>
  );
}
