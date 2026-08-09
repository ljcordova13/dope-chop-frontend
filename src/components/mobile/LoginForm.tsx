import React, { useState } from 'react';
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Alert, SafeAreaView, StatusBar } from 'react-native';
import { Scissors } from 'lucide-react-native';

interface LoginFormProps {
  onSuccess: () => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isRegistering, setIsRegistering] = useState(false);

  const handleSubmit = () => {
    if (!email || !password) {
      Alert.alert('Missing Fields', 'Please enter your email and password.');
      return;
    }
    onSuccess();
  };

  return (
    <SafeAreaView style={styles.loginContainer}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <View style={styles.loginBox}>
        {/* Authentic DOPE CHOP Logo */}
        <View style={styles.loginLogoWrapper}>
          <Text style={styles.loginLogoComb}>|||||</Text>
          <Text style={styles.loginLogoMain}>DOPE</Text>
          <View style={styles.loginLogoSubRow}>
            <Scissors size={18} color="#000000" style={{ transform: [{ rotate: '-45deg' }] }} />
            <Text style={styles.loginLogoSub}>CHOP<sup>®</sup></Text>
          </View>
        </View>

        {/* Form Inputs Matching Gray Pill Wireframe */}
        <View style={styles.loginForm}>
          <TextInput
            style={styles.pillInput}
            value={email}
            onChangeText={setEmail}
            placeholder="jayden@dopechop.com"
            placeholderTextColor="#999999"
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextInput
            style={styles.pillInput}
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••••••"
            placeholderTextColor="#999999"
            secureTextEntry
          />

          <TouchableOpacity style={styles.loginSubmitBtn} onPress={handleSubmit}>
            <Text style={styles.loginSubmitBtnText}>
              {isRegistering ? 'CREATE ACCOUNT & GET $100' : 'LOG IN'}
            </Text>
          </TouchableOpacity>

          {/* Wireframe Secondary Action Links */}
          <View style={styles.loginLinksWrapper}>
            <TouchableOpacity onPress={() => setIsRegistering(!isRegistering)}>
              <Text style={styles.loginLinkText}>
                {isRegistering ? 'ALREADY HAVE AN ACCOUNT? LOG IN' : 'CREATE ACCOUNT'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => Alert.alert('Password Reset', 'Instructions sent to your email.')}>
              <Text style={styles.loginSubLinkText}>FORGOT PASSWORD</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  loginContainer: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  loginBox: {
    width: '100%',
    maxWidth: 380,
    alignItems: 'center',
    gap: 32,
  },
  loginLogoWrapper: {
    alignItems: 'center',
  },
  loginLogoComb: {
    fontSize: 14,
    fontWeight: '900',
    color: '#000000',
    letterSpacing: 4,
    marginBottom: -6,
  },
  loginLogoMain: {
    fontFamily: 'Space Grotesk',
    fontSize: 32,
    fontWeight: '900',
    letterSpacing: 2,
    color: '#000000',
  },
  loginLogoSubRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: -6,
  },
  loginLogoSub: {
    fontFamily: 'Space Grotesk',
    fontSize: 26,
    fontWeight: '900',
    letterSpacing: 2,
    color: '#000000',
  },
  loginForm: {
    width: '100%',
    gap: 16,
  },
  pillInput: {
    backgroundColor: '#E5E5E5',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 16,
    fontSize: 14,
    fontWeight: '600',
    color: '#000000',
  },
  loginSubmitBtn: {
    backgroundColor: '#000000',
    borderRadius: 25,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 8,
  },
  loginSubmitBtnText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 14,
    letterSpacing: 1,
  },
  loginLinksWrapper: {
    alignItems: 'center',
    gap: 12,
    marginTop: 8,
  },
  loginLinkText: {
    color: '#000000',
    fontSize: 12,
    fontWeight: '800',
    textDecorationLine: 'underline',
  },
  loginSubLinkText: {
    color: '#666666',
    fontSize: 11,
    fontWeight: '700',
  },
});
