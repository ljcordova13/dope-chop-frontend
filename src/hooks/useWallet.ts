import { useState, useEffect } from 'react';
import { api, Transaction } from '../lib/api';

export function useWallet() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    loadTransactions();
  }, []);

  const loadTransactions = async () => {
    setLoading(true);
    const txns = await api.getTransactions();
    setTransactions(txns);
    setLoading(false);
  };

  const topUp = async (amount: number) => {
    const res = await api.topUpWallet(amount);
    if (res.success) {
      loadTransactions();
    }
    return res;
  };

  return {
    transactions,
    loading,
    topUp,
    refreshTransactions: loadTransactions
  };
}
