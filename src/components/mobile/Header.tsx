import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { User as UserIcon, Scissors, LogOut } from 'lucide-react-native';

interface HeaderProps {
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onLogout }) => {
  return (
    <View style={styles.header}>
      <TouchableOpacity style={styles.headerUser} onPress={onLogout}>
        <View style={styles.avatarCircle}>
          <UserIcon size={20} color="#000000" />
        </View>
        <View>
          <Text style={styles.headerUserText}>INSPIRE ALLIANCE</Text>
          <View style={styles.badgeRow}>
            <Scissors size={10} color="#00AA44" />
            <Text style={styles.badgeText}>DOPE VIP MEMBER</Text>
          </View>
        </View>
      </TouchableOpacity>

      {/* Authentic DOPE CHOP Logo Header Display */}
      <View style={styles.logoHeaderWrapper}>
        <Text style={styles.logoCombAccent}>|||||</Text>
        <Text style={styles.logoTitleMain}>DOPE</Text>
        <View style={styles.logoSubRow}>
          <Scissors size={12} color="#000000" style={styles.logoScissorsIcon} />
          <Text style={styles.logoTitleSub}>CHOP<sup>®</sup></Text>
        </View>
      </View>

      <TouchableOpacity style={styles.settingsBtn} onPress={onLogout}>
        <LogOut size={22} color="#000000" />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#EBEBEB',
  },
  headerUser: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  avatarCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: '#D97706',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFBEB',
  },
  headerUserText: {
    fontWeight: '900',
    fontSize: 14,
    color: '#000000',
    letterSpacing: -0.3,
  },
  badgeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: 1,
  },
  badgeText: {
    color: '#00AA44',
    fontSize: 9,
    fontWeight: '800',
  },
  logoHeaderWrapper: {
    alignItems: 'center',
    position: 'relative',
  },
  logoCombAccent: {
    fontSize: 9,
    fontWeight: '900',
    color: '#000000',
    letterSpacing: 2,
    marginTop: -4,
    marginBottom: -6,
  },
  logoTitleMain: {
    fontFamily: 'Space Grotesk',
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: 2,
    color: '#000000',
  },
  logoSubRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 2,
    marginTop: -4,
  },
  logoScissorsIcon: {
    transform: [{ rotate: '-45deg' }],
  },
  logoTitleSub: {
    fontFamily: 'Space Grotesk',
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 2,
    color: '#000000',
  },
  settingsBtn: {
    padding: 4,
  },
});
