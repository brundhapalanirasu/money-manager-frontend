import React, { useState } from 'react';
import axios from 'axios';

const TransactionModal = ({ isOpen, onClose, onSave, division }) => {
  const [type, setType] = useState('Income');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/transactions', {
        type, amount: Number(amount), category, division, date: new Date()
      });
      onSave();
      onClose();
      setAmount('');
      setCategory('');
    } catch (err) { alert("Backend error!"); }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
      <div style={{ background: 'white', padding: '25px', borderRadius: '12px', width: '350px' }}>
        <div style={{ display: 'flex', borderBottom: '2px solid #eee', marginBottom: '20px' }}>
          <button onClick={() => setType('Income')} style={{ flex: 1, padding: '10px', borderBottom: type === 'Income' ? '3px solid green' : 'none', color: type === 'Income' ? 'green' : '#333' }}>Income</button>
          <button onClick={() => setType('Expense')} style={{ flex: 1, padding: '10px', borderBottom: type === 'Expense' ? '3px solid red' : 'none', color: type === 'Expense' ? 'red' : '#333' }}>Expense</button>
        </div>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <input type="number" placeholder="Amount" value={amount} onChange={(e) => setAmount(e.target.value)} required style={{ padding: '10px' }} />
          <input type="text" placeholder="Category" value={category} onChange={(e) => setCategory(e.target.value)} required style={{ padding: '10px' }} />
          <button type="submit" style={{ padding: '12px', backgroundColor: type === 'Income' ? '#28a745' : '#dc3545', color: 'white', border: 'none', borderRadius: '5px' }}>Save {type}</button>
          <button type="button" onClick={onClose} style={{ padding: '10px', background: 'none', border: 'none' }}>Cancel</button>
        </form>
      </div>
    </div>
  );
};

export default TransactionModal;