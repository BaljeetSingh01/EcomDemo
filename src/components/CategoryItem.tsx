import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Image,
} from 'react-native';
import { moderateScale, moderateScaleVertical, width } from '../utils/responsive';
import imagePath from '../constants/imagePath';

export type CategoryItemType = {
  id: number | string;
  name: string;
  image: string;
};

type Props = {
  item: CategoryItemType;
  selected?: boolean;
  onPress?: () => void;
};

export function CategoryItem({ item, selected, onPress }: Props) {

  return (
    <TouchableOpacity
      style={styles.wrap}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <View style={{width:moderateScale(50),height:moderateScaleVertical(50),borderWidth:selected?1:0  ,borderColor:selected?'white':'black',justifyContent:'center',alignItems:'center',
        borderRadius:moderateScale(50)
      }}>
      <View style={{width:moderateScale(46),height:moderateScaleVertical(46),borderWidth:1,borderColor: selected?'black':'white',borderRadius:moderateScale(50),overflow:'hidden'}}>
      <Image
            source={ { uri: item.image }
            }
            style={styles.categoryImage}
            resizeMode="cover"
          />
      </View>
      </View>
      
    

      <Text style={styles.label}>{item.name}</Text>
    </TouchableOpacity>
  );
}

const size = moderateScale(46);
// const size = moderateScale(46);

const styles = StyleSheet.create({
  wrap: {
    alignItems: 'center',
    width: width / 4,
  },

  circle: {
    width: size,
    height: size,
    borderRadius: size / 2,
    backgroundColor: '#2a2a2a',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: moderateScale(6),
  },

  circleSelected: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: 'black',
  },

  innerWrapper: {
    width: moderateScale(40),
    height: moderateScale(40),
    borderRadius: 20,
    overflow: 'hidden',  
    justifyContent: 'center',
    alignItems: 'center',
  },

  innerCircle: {
    borderWidth: 1.4,
    borderColor: 'black',
  },

  categoryImage: {
    width:  moderateScale(46),
    height: moderateScaleVertical(46  ),
    borderRadius:moderateScale(50)
  },

  label: {
    fontSize: moderateScale(12),
    color: '#fff',
  },
});
