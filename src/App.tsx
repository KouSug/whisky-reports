import React, { useState, useEffect } from 'react';
import { WhiskyRecord } from './types';
import RecordForm from './RecordForm';
import RecordList from './RecordList';
import './index.css';

function App() {
  const [records, setRecords] = useState<WhiskyRecord[]>([]);
  const [showForm, setShowForm] = useState(false);

  // Load records from LocalStorage on mount
  useEffect(() => {
    const saved = localStorage.getItem('whisky_records');
    if (saved) {
      try {
        setRecords(JSON.parse(saved));
      } catch (e) {
        console.error('Failed to parse records', e);
      }
    }
  }, []);

  // Save records to LocalStorage when changed
  useEffect(() => {
    localStorage.setItem('whisky_records', JSON.stringify(records));
  }, [records]);

  const handleSave = (record: WhiskyRecord) => {
    setRecords([record, ...records]);
    setShowForm(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('この記録を削除してもよろしいですか？')) {
      setRecords(records.filter(r => r.id !== id));
    }
  };

  return (
    <div className="app-container">
      <header>
        <h1>WHISKY REPORTS</h1>
        <p>Premium Tasting Notes Collection</p>
      </header>

      <main>
        {!showForm ? (
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <button className="btn" onClick={() => setShowForm(true)}>
              新しいテイスティングを記録する
            </button>
          </div>
        ) : (
          <RecordForm onSave={handleSave} onCancel={() => setShowForm(false)} />
        )}

        <h2 style={{ borderLeft: '4px solid var(--accent-color)', paddingLeft: '1rem', margin: '2rem 0' }}>
          Tasting History
        </h2>

        <RecordList records={records} onDelete={handleDelete} />
      </main>

      <footer style={{ textAlign: 'center', marginTop: '4rem', color: 'var(--text-secondary)', fontSize: '0.8rem' }}>
        &copy; 2026 Whisky Reports. Elegant Tasting Management.
      </footer>
    </div>
  );
}

export default App;
