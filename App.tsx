import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
  Modal,
  Alert,
  TextInput
} from 'react-native';
import {
  Scissors,
  Plus,
  Repeat,
  Tag,
  History,
  X,
  CheckCircle2
} from 'lucide-react-native';

import { Header } from './src/components/mobile/Header';
import { LoginForm } from './src/components/mobile/LoginForm';
import { BalanceCard } from './src/components/mobile/BalanceCard';
import { ServicesGrid } from './src/components/mobile/ServicesGrid';
import { WalletService } from './src/services/walletService';

export default function App() {
  // Authentication Toggle
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(true);

  // Navigation & State
  const [activeTab, setActiveTab] = useState<'Wallet' | 'Savings' | 'Virtual Cards'>('Wallet');
  const [balance, setBalance] = useState<number>(8991.00);

  // Modals
  const [topUpModalVisible, setTopUpModalVisible] = useState<boolean>(false);
  const [bookingModalVisible, setBookingModalVisible] = useState<boolean>(false);
  const [transferModalVisible, setTransferModalVisible] = useState<boolean>(false);
  const [historyModalVisible, setHistoryModalVisible] = useState<boolean>(false);
  const [activeServiceModal, setActiveServiceModal] = useState<string | null>(null);

  // Transfer Form State
  const [transferRecipient, setTransferRecipient] = useState<string>('');
  const [transferAmount, setTransferAmount] = useState<string>('');

  // Sample Transaction History
  const [transactions, setTransactions] = useState([
    { id: '1', title: 'Top-Up via Card', type: 'IN', amount: 500.00, date: 'Today, 02:15 PM' },
    { id: '2', title: 'Payment for Signature Cut', type: 'OUT', amount: 45.00, date: 'Aug 09, 2026' },
    { id: '3', title: 'Member Transfer to @marcus', type: 'OUT', amount: 100.00, date: 'Aug 07, 2026' },
    { id: '4', title: 'VIP Cashback Reward', type: 'IN', amount: 25.00, date: 'Aug 05, 2026' },
  ]);

  // Handle Top Up using WalletService
  const handleTopUp = (amount: number) => {
    const bonus = WalletService.calculateBonus(amount);
    const txn = WalletService.createTopUpTransaction(amount, bonus);
    setBalance((prev: number) => prev + (amount + bonus));
    setTransactions((prev: any) => [txn, ...prev]);
    setTopUpModalVisible(false);
    Alert.alert('Deposit Successful! ⚡', `Added $${amount.toFixed(2)}${bonus > 0 ? ` + $${bonus} bonus cash` : ''} to your Dope Wallet.`);
  };

  // Handle Transfer using WalletService
  const handleTransferSubmit = () => {
    const numAmt = parseFloat(transferAmount);
    if (!transferRecipient || isNaN(numAmt) || numAmt <= 0) {
      Alert.alert('Error', 'Please enter a valid recipient and transfer amount.');
      return;
    }
    if (balance < numAmt) {
      Alert.alert('Insufficient Balance', 'Your available balance is lower than the transfer amount.');
      return;
    }

    const txn = WalletService.createTransferTransaction(transferRecipient, numAmt);
    setBalance((prev: number) => prev - numAmt);
    setTransactions((prev: any) => [txn, ...prev]);
    setTransferRecipient('');
    setTransferAmount('');
    setTransferModalVisible(false);
    Alert.alert('Transfer Completed! 💸', `Successfully sent $${numAmt.toFixed(2)} to ${transferRecipient}.`);
  };

  // Handle Booking Pay
  const handlePayCut = () => {
    const price = 45.00;
    if (balance < price) {
      Alert.alert('Insufficient Balance', 'Please top up your Dope Wallet before booking.');
      return;
    }
    setBalance((prev: number) => prev - price);
    setTransactions((prev: any) => [
      { id: Date.now().toString(), title: 'Haircut Reservation (Signature Fade)', type: 'OUT', amount: price, date: 'Just now' },
      ...prev
    ]);
    setBookingModalVisible(false);
    Alert.alert('Booking Confirmed! ✂️', 'Your haircut appointment has been reserved and deducted from your Dope Wallet.');
  };

  // Dispatcher for the 6 DOPE Services
  const handleServiceSelect = (serviceName: string) => {
    if (serviceName === 'Cuts' || serviceName === 'Calendar') {
      setBookingModalVisible(true);
    } else if (serviceName === 'Top Up') {
      setTopUpModalVisible(true);
    } else {
      setActiveServiceModal(serviceName);
    }
  };

  // 1. RENDER LOGIN SCREEN MATCHING EXACT WIREFRAME
  if (!isLoggedIn) {
    return <LoginForm onSuccess={() => setIsLoggedIn(true)} />;
  }

  // 2. RENDER MAIN APPLICATION DASHBOARD
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      {/* MODULAR HEADER */}
      <Header onLogout={() => setIsLoggedIn(false)} />

      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        
        {/* TOP SEGMENTED TABS */}
        <View style={styles.segmentedTabContainer}>
          {(['Wallet', 'Savings', 'Virtual Cards'] as const).map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[styles.segmentedTabBtn, activeTab === tab && styles.segmentedTabBtnActive]}
              onPress={() => setActiveTab(tab)}
            >
              <Text style={[styles.segmentedTabText, activeTab === tab && styles.segmentedTabTextActive]}>
                {tab === 'Wallet' ? 'Wallet' : tab === 'Savings' ? 'Term Savings' : 'Virtual Cards'}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* MODULAR BALANCE CARD */}
        <BalanceCard
          balance={balance}
          onDeposit={() => setTopUpModalVisible(true)}
          onWithdraw={() => setBookingModalVisible(true)}
        />

        {/* 4 FEATURE ACTION CARDS */}
        <View style={styles.actionCardsGrid}>
          <TouchableOpacity style={styles.actionCard} onPress={() => setTransferModalVisible(true)}>
            <View style={styles.actionIconCircle}>
              <Repeat size={20} color="#D97706" />
            </View>
            <Text style={styles.actionCardText}>Transfer</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionCard} onPress={() => setBookingModalVisible(true)}>
            <View style={styles.actionIconCircle}>
              <Scissors size={20} color="#D97706" />
            </View>
            <Text style={styles.actionCardText}>Cuts Menu</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionCard} onPress={() => setActiveServiceModal('PROMO')}>
            <View style={styles.actionIconCircle}>
              <Tag size={20} color="#D97706" />
            </View>
            <Text style={styles.actionCardText}>PROMO</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionCard} onPress={() => setHistoryModalVisible(true)}>
            <View style={styles.actionIconCircle}>
              <History size={20} color="#D97706" />
            </View>
            <Text style={styles.actionCardText}>History</Text>
          </TouchableOpacity>
        </View>

        {/* MODULAR SERVICES GRID (Details, Cuts, PROMO, Calendar, Top Up, Cloths) */}
        <ServicesGrid onSelectService={handleServiceSelect} />

      </ScrollView>

      {/* FLOATING ACTION BUTTON (FAB) */}
      <View style={styles.fabContainer}>
        <TouchableOpacity style={styles.fabButton} onPress={() => setBookingModalVisible(true)}>
          <Plus size={32} color="#FFFFFF" strokeWidth={3} />
        </TouchableOpacity>
      </View>

      {/* SERVICE MODAL POPUP FOR DETAILS, PROMO, CLOTHS */}
      <Modal visible={activeServiceModal !== null} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>
                {activeServiceModal === 'Details' ? 'SHOP & BARBER DETAILS' : activeServiceModal === 'PROMO' ? 'ACTIVE DOPE PROMOS' : 'DOPE STREETWEAR CLOTHS'}
              </Text>
              <TouchableOpacity onPress={() => setActiveServiceModal(null)}>
                <X size={24} color="#FFFFFF" />
              </TouchableOpacity>
            </View>

            {activeServiceModal === 'Details' && (
              <View style={{ gap: 8 }}>
                <Text style={styles.modalSubtitle}>💈 Location: 482 Fairfax Avenue, Los Angeles, CA</Text>
                <Text style={styles.modalSubtitle}>⏰ Hours: Mon - Sat (9am - 8pm)</Text>
                <Text style={styles.modalSubtitle}>⭐ Rating: 4.9/5 (1,240 Verified Reviews)</Text>
              </View>
            )}

            {activeServiceModal === 'PROMO' && (
              <View style={{ gap: 10 }}>
                <View style={{ backgroundColor: '#1A1A1A', padding: 12, borderRadius: 10 }}>
                  <Text style={{ color: '#00FF66', fontWeight: '900' }}>🏷️ 10% WALLET RELOAD CASHBACK</Text>
                  <Text style={{ color: '#AAA', fontSize: 12 }}>Top up $100 or more to receive instant $10 bonus cash.</Text>
                </View>
                <View style={{ backgroundColor: '#1A1A1A', padding: 12, borderRadius: 10 }}>
                  <Text style={{ color: '#00FF66', fontWeight: '900' }}>✂️ FIRST TIME MEMBER DISCOUNT</Text>
                  <Text style={{ color: '#AAA', fontSize: 12 }}>Get 15% off your first Signature Skin Fade.</Text>
                </View>
              </View>
            )}

            {activeServiceModal === 'Cloths' && (
              <View style={{ gap: 10 }}>
                <View style={{ backgroundColor: '#1A1A1A', padding: 12, borderRadius: 10, flexDirection: 'row', justifyContent: 'space-between' }}>
                  <View>
                    <Text style={{ color: '#FFF', fontWeight: '900' }}>👕 DOPE CHOP Heavyweight Hoodie</Text>
                    <Text style={{ color: '#AAA', fontSize: 12 }}>Obsidian Black • 450 GSM Cotton</Text>
                  </View>
                  <Text style={{ color: '#00FF66', fontWeight: '900' }}>$75.00</Text>
                </View>
                <View style={{ backgroundColor: '#1A1A1A', padding: 12, borderRadius: 10, flexDirection: 'row', justifyContent: 'space-between' }}>
                  <View>
                    <Text style={{ color: '#FFF', fontWeight: '900' }}>🧢 DOPE Razor Edge Snapback</Text>
                    <Text style={{ color: '#AAA', fontSize: 12 }}>High-Contrast Embroidery</Text>
                  </View>
                  <Text style={{ color: '#00FF66', fontWeight: '900' }}>$35.00</Text>
                </View>
              </View>
            )}

            <TouchableOpacity style={styles.confirmBtn} onPress={() => setActiveServiceModal(null)}>
              <CheckCircle2 size={20} color="#000000" />
              <Text style={styles.confirmBtnText}>CLOSE</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* DEPOSIT / TOP UP MODAL */}
      <Modal visible={topUpModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>DEPOSIT / RELOAD WALLET</Text>
              <TouchableOpacity onPress={() => setTopUpModalVisible(false)}>
                <X size={24} color="#FFFFFF" />
              </TouchableOpacity>
            </View>

            <Text style={styles.modalSubtitle}>Select an instant reload amount:</Text>

            <View style={styles.modalButtonsGrid}>
              <TouchableOpacity style={styles.modalAmtBtn} onPress={() => handleTopUp(1000)}>
                <Text style={styles.modalAmtText}>PHP 1,000.00</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.modalAmtBtn} onPress={() => handleTopUp(2500)}>
                <Text style={styles.modalAmtText}>PHP 2,500.00</Text>
                <Text style={styles.bonusBadge}>+ PHP 100 BONUS</Text>
              </TouchableOpacity>

              <TouchableOpacity style={[styles.modalAmtBtn, styles.modalAmtBtnHighlight]} onPress={() => handleTopUp(5000)}>
                <Text style={[styles.modalAmtText, { color: '#000000' }]}>PHP 5,000.00</Text>
                <Text style={[styles.bonusBadge, { color: '#000000' }]}>+ PHP 250 BONUS</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* TRANSFER MODAL */}
      <Modal visible={transferModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>TRANSFER FUNDS</Text>
              <TouchableOpacity onPress={() => setTransferModalVisible(false)}>
                <X size={24} color="#FFFFFF" />
              </TouchableOpacity>
            </View>

            <Text style={styles.modalSubtitle}>Recipient Email / Username:</Text>
            <TextInput
              style={styles.modalInput}
              value={transferRecipient}
              onChangeText={setTransferRecipient}
              placeholder="e.g. @marcus or marcus@dopechop.com"
              placeholderTextColor="#666"
            />

            <Text style={styles.modalSubtitle}>Amount (PHP):</Text>
            <TextInput
              style={styles.modalInput}
              value={transferAmount}
              onChangeText={setTransferAmount}
              keyboardType="numeric"
              placeholder="0.00"
              placeholderTextColor="#666"
            />

            <TouchableOpacity style={styles.confirmBtn} onPress={handleTransferSubmit}>
              <Repeat size={20} color="#000000" />
              <Text style={styles.confirmBtnText}>COMPLETE TRANSFER</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* HISTORY MODAL */}
      <Modal visible={historyModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={[styles.modalBox, { maxHeight: '80%' }]}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>TRANSACTION AUDIT LEDGER</Text>
              <TouchableOpacity onPress={() => setHistoryModalVisible(false)}>
                <X size={24} color="#FFFFFF" />
              </TouchableOpacity>
            </View>

            <ScrollView>
              {transactions.map((t) => (
                <View key={t.id} style={styles.historyRow}>
                  <View style={styles.historyRowLeft}>
                    <View style={[styles.historyBadge, { backgroundColor: t.type === 'IN' ? '#003311' : '#330000' }]}>
                      <Text style={{ color: t.type === 'IN' ? '#00FF66' : '#FF4444', fontWeight: '900', fontSize: 12 }}>
                        {t.type === 'IN' ? '↓' : '↑'}
                      </Text>
                    </View>
                    <View>
                      <Text style={styles.historyTitle}>{t.title}</Text>
                      <Text style={styles.historyDate}>{t.date}</Text>
                    </View>
                  </View>
                  <Text style={[styles.historyAmount, { color: t.type === 'IN' ? '#00FF66' : '#FFFFFF' }]}>
                    {t.type === 'IN' ? '+' : '-'}${t.amount.toFixed(2)}
                  </Text>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* BOOKING MODAL */}
      <Modal visible={bookingModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>RESERVE HAIRCUT APPOINTMENT</Text>
              <TouchableOpacity onPress={() => setBookingModalVisible(false)}>
                <X size={24} color="#FFFFFF" />
              </TouchableOpacity>
            </View>

            <Text style={styles.modalSubtitle}>Service: Signature Dope Fade ($45.00)</Text>
            <Text style={styles.modalSubtitle}>Barber: Marcus "Razor" Knox</Text>

            <TouchableOpacity style={styles.confirmBtn} onPress={handlePayCut}>
              <CheckCircle2 size={20} color="#000000" />
              <Text style={styles.confirmBtnText}>CONFIRM & DEDUCT $45.00</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F7',
  },
  scrollContent: {
    padding: 18,
    paddingBottom: 110,
  },
  segmentedTabContainer: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 18,
  },
  segmentedTabBtn: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
  },
  segmentedTabBtnActive: {
    backgroundColor: '#E0551B',
  },
  segmentedTabText: {
    color: '#555555',
    fontSize: 12,
    fontWeight: '700',
  },
  segmentedTabTextActive: {
    color: '#FFFFFF',
    fontWeight: '900',
  },
  actionCardsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
    marginBottom: 20,
  },
  actionCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 3,
    gap: 8,
  },
  actionIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#FFFBEB',
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionCardText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#333333',
    textAlign: 'center',
  },
  fabContainer: {
    position: 'absolute',
    bottom: 24,
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  fabButton: {
    width: 68,
    height: 68,
    borderRadius: 34,
    backgroundColor: '#000000',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.35,
    shadowRadius: 10,
    elevation: 8,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.85)',
    justifyContent: 'flex-end',
  },
  modalBox: {
    backgroundColor: '#121212',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 24,
    borderTopWidth: 2,
    borderColor: '#00FF66',
    gap: 16,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '900',
  },
  modalSubtitle: {
    color: '#A1A1AA',
    fontSize: 14,
  },
  modalInput: {
    backgroundColor: '#1A1A1A',
    borderColor: '#27272A',
    borderWidth: 1,
    borderRadius: 12,
    padding: 14,
    color: '#FFFFFF',
    fontSize: 14,
  },
  modalButtonsGrid: {
    gap: 12,
    marginTop: 8,
  },
  modalAmtBtn: {
    backgroundColor: '#1A1A1A',
    borderColor: '#27272A',
    borderWidth: 1,
    padding: 16,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  modalAmtBtnHighlight: {
    backgroundColor: '#00FF66',
    borderColor: '#00FF66',
  },
  modalAmtText: {
    color: '#FFFFFF',
    fontWeight: '900',
    fontSize: 16,
  },
  bonusBadge: {
    color: '#00FF66',
    fontWeight: '800',
    fontSize: 12,
  },
  confirmBtn: {
    backgroundColor: '#00FF66',
    padding: 16,
    borderRadius: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 12,
  },
  confirmBtnText: {
    color: '#000000',
    fontWeight: '900',
    fontSize: 14,
  },
  historyRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#222222',
  },
  historyRowLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  historyBadge: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  historyTitle: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  historyDate: {
    color: '#888888',
    fontSize: 11,
  },
  historyAmount: {
    fontSize: 15,
    fontWeight: '900',
  },
});
