import React, { useState } from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import { ArrowDownLeft, ArrowUpRight } from 'lucide-react-native';

interface BalanceCardProps {
  balance: number;
  onDeposit: () => void;
  onWithdraw: () => void;
}

export const BalanceCard: React.FC<BalanceCardProps> = ({ balance, onDeposit, onWithdraw }) => {
  const [showBalance, setShowBalance] = useState(true);

  return (
    <View style={styles.inspireCard}>
      <Text style={styles.inspireCardTitle}>INSPIRE MEMBERS</Text>

      <View style={styles.balanceRowHeader}>
        <Text style={styles.balanceLabelText}>Available Balance</Text>
        <TouchableOpacity onPress={() => setShowBalance(!showBalance)}>
          <Text style={styles.eyeIconText}>{showBalance ? '👁' : '🙈'}</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.balanceValueText}>
        PHP <Text style={styles.balanceValueAmount}>{showBalance ? balance.toLocaleString('en-US', { minimumFractionDigits: 2 }) : '••••••'}</Text>
      </Text>

      <View style={styles.cardDivider} />

      {/* Deposit & Withdraw/Pay Buttons */}
      <View style={styles.cardActionRow}>
        <TouchableOpacity style={styles.depositBtn} onPress={onDeposit}>
          <ArrowDownLeft size={18} color="#554422" />
          <Text style={styles.depositBtnText}>Deposit</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.withdrawBtn} onPress={onWithdraw}>
          <ArrowUpRight size={18} color="#FFFFFF" />
          <Text style={styles.withdrawBtnText}>Withdraw</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  inspireCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 4,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#F0EAD6',
  },
  inspireCardTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#B48811',
    letterSpacing: 1.5,
    fontFamily: 'serif',
    textAlign: 'center',
    marginBottom: 16,
  },
  balanceRowHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  balanceLabelText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#666666',
  },
  eyeIconText: {
    fontSize: 14,
  },
  balanceValueText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#000000',
    marginTop: 4,
  },
  balanceValueAmount: {
    fontSize: 34,
    fontWeight: '900',
    color: '#000000',
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#E5E5E5',
    marginVertical: 16,
  },
  cardActionRow: {
    flexDirection: 'row',
    gap: 12,
  },
  depositBtn: {
    flex: 1,
    backgroundColor: '#D1C7BD',
    paddingVertical: 14,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  depositBtnText: {
    color: '#332211',
    fontWeight: '900',
    fontSize: 15,
  },
  withdrawBtn: {
    flex: 1,
    backgroundColor: '#5C4A26',
    paddingVertical: 14,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },
  withdrawBtnText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 15,
  },
});
