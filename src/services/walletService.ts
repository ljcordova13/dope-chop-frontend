import { api, Transaction } from '../lib/api';

export class WalletService {
  static calculateReloadBonus(amount: number): number {
    if (amount >= 100) return 10;
    if (amount >= 50) return 5;
    return 0;
  }

  static calculateBonus(amount: number): number {
    if (amount >= 1000) return 100;
    if (amount >= 2500) return 100;
    if (amount >= 5000) return 250;
    return 0;
  }

  static createTopUpTransaction(amount: number, bonus: number): Transaction {
    return {
      id: `txn-${Date.now()}`,
      userId: 'usr-client-01',
      amount: amount + bonus,
      type: 'TOP_UP',
      status: 'SUCCESS',
      description: `Deposit (${bonus > 0 ? `+PHP ${bonus} Bonus` : 'Card'})`,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
  }

  static createTransferTransaction(recipient: string, amount: number): Transaction {
    return {
      id: `txn-${Date.now()}`,
      userId: 'usr-client-01',
      amount,
      type: 'TRANSFER',
      status: 'SUCCESS',
      description: `Transfer to ${recipient}`,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
  }

  static async reloadWallet(amount: number) {
    return await api.topUpWallet(amount);
  }

  static async fetchUserTransactions(): Promise<Transaction[]> {
    return await api.getTransactions();
  }
}
