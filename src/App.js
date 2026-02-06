import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { PlusCircle, Building2, User } from 'lucide-react';
import TransactionModal from './TransactionModal';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [division, setDivision] = useState('Personal');

  const fetchTransactions = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/transactions?division=${division}`);
      setTransactions(res.data);
    } catch (err) { 
      console.error("Check backend connection", err); 
    }
  };

  useEffect(() => { fetchTransactions(); }, [division]);

  // --- TOTAL LOGIC START ---
  const totalIncome = transactions
    .filter(t => t.type === 'Income')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const totalExpense = transactions
    .filter(t => t.type === 'Expense')
    .reduce((acc, curr) => acc + curr.amount, 0);

  const balance = totalIncome - totalExpense;
  // --- TOTAL LOGIC END ---

  return (
    <div style={{ padding: '30px', backgroundColor: '#f0f2f5', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <header style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
        <h1>Money Manager</h1>
        <button onClick={() => setIsModalOpen(true)} style={{ background: '#007bff', color: 'white', padding: '10px 20px', border: 'none', borderRadius: '5px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <PlusCircle size={20} /> Add Transaction
        </button>
      </header>

      <div style={{ marginBottom: '20px', display: 'flex', gap: '10px' }}>
        <button onClick={() => setDivision('Personal')} style={{ padding: '10px', borderRadius: '5px', backgroundColor: division === 'Personal' ? '#fff' : '#ddd', border: '1px solid #ccc', cursor: 'pointer' }}>
          <User size={16} /> Personal
        </button>
        <button onClick={() => setDivision('Office')} style={{ padding: '10px', borderRadius: '5px', backgroundColor: division === 'Office' ? '#fff' : '#ddd', border: '1px solid #ccc', cursor: 'pointer' }}>
          <Building2 size={16} /> Office
        </button>
      </div>

      {/* --- SUMMARY CARDS UI --- */}
      <div style={{ display: 'flex', gap: '20px', marginBottom: '20px' }}>
        <div style={{ flex: 1, padding: '20px', background: '#d1e7dd', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
          <p style={{ margin: 0, color: '#0f5132', fontSize: '14px' }}>Total Income</p>
          <h2 style={{ margin: '5px 0 0 0', color: '#0f5132' }}>₹{totalIncome}</h2>
        </div>
        <div style={{ flex: 1, padding: '20px', background: '#f8d7da', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
          <p style={{ margin: 0, color: '#842029', fontSize: '14px' }}>Total Expense</p>
          <h2 style={{ margin: '5px 0 0 0', color: '#842029' }}>₹{totalExpense}</h2>
        </div>
        <div style={{ flex: 1, padding: '20px', background: '#cfe2ff', borderRadius: '10px', boxShadow: '0 2px 5px rgba(0,0,0,0.05)' }}>
          <p style={{ margin: 0, color: '#084298', fontSize: '14px' }}>Net Balance</p>
          <h2 style={{ margin: '5px 0 0 0', color: '#084298' }}>₹{balance}</h2>
        </div>
      </div>

      <div style={{ background: 'white', padding: '20px', borderRadius: '10px', height: '350px', boxShadow: '0 2px 10px rgba(0,0,0,0.1)' }}>
        <h3 style={{ marginTop: 0 }}>Expenditure Chart ({division})</h3>
        <ResponsiveContainer width="100%" height="90%">
          <BarChart data={transactions}>
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="amount">
              {transactions.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.type === 'Income' ? '#28a745' : '#dc3545'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <TransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={fetchTransactions} 
        division={division}
      />
    </div>
  );
}

export default App;