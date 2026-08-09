import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { Info, Scissors, Tag, Calendar, Wallet, Shirt } from 'lucide-react-native';

interface ServicesGridProps {
  onSelectService: (serviceName: string) => void;
}

export const ServicesGrid: React.FC<ServicesGridProps> = ({ onSelectService }) => {
  return (
    <View style={styles.servicesContainer}>
      <Text style={styles.servicesSectionHeader}>Services</Text>

      <View style={styles.servicesIconsGrid}>
        {/* 1. Details */}
        <TouchableOpacity style={styles.serviceBox} onPress={() => onSelectService('Details')}>
          <View style={styles.serviceIconFrame}>
            <Info size={22} color="#000000" />
          </View>
          <Text style={styles.serviceBoxLabel}>Details</Text>
        </TouchableOpacity>

        {/* 2. Cuts */}
        <TouchableOpacity style={styles.serviceBox} onPress={() => onSelectService('Cuts')}>
          <View style={styles.serviceIconFrame}>
            <Scissors size={22} color="#000000" />
          </View>
          <Text style={styles.serviceBoxLabel}>Cuts</Text>
        </TouchableOpacity>

        {/* 3. PROMO */}
        <TouchableOpacity style={styles.serviceBox} onPress={() => onSelectService('PROMO')}>
          <View style={styles.serviceIconFrame}>
            <Tag size={22} color="#000000" />
          </View>
          <Text style={styles.serviceBoxLabel}>PROMO</Text>
        </TouchableOpacity>

        {/* 4. Calendar */}
        <TouchableOpacity style={styles.serviceBox} onPress={() => onSelectService('Calendar')}>
          <View style={styles.serviceIconFrame}>
            <Calendar size={22} color="#000000" />
          </View>
          <Text style={styles.serviceBoxLabel}>Calendar</Text>
        </TouchableOpacity>

        {/* 5. Top Up */}
        <TouchableOpacity style={styles.serviceBox} onPress={() => onSelectService('Top Up')}>
          <View style={styles.serviceIconFrame}>
            <Wallet size={22} color="#000000" />
          </View>
          <Text style={styles.serviceBoxLabel}>Top Up</Text>
        </TouchableOpacity>

        {/* 6. Cloths */}
        <TouchableOpacity style={styles.serviceBox} onPress={() => onSelectService('Cloths')}>
          <View style={styles.serviceIconFrame}>
            <Shirt size={22} color="#000000" />
          </View>
          <Text style={styles.serviceBoxLabel}>Cloths</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  servicesContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  servicesSectionHeader: {
    fontSize: 18,
    fontWeight: '900',
    color: '#000000',
    marginBottom: 16,
  },
  servicesIconsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  serviceBox: {
    width: '28%',
    alignItems: 'center',
    gap: 6,
  },
  serviceIconFrame: {
    width: 54,
    height: 54,
    borderRadius: 18,
    backgroundColor: '#F5F5F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  serviceBoxLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#222222',
    textAlign: 'center',
  },
});
