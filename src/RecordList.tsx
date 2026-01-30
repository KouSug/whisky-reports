import React from 'react';
import { WhiskyRecord } from './types';

interface Props {
    records: WhiskyRecord[];
    onDelete: (id: string) => void;
}

const RecordList: React.FC<Props> = ({ records, onDelete }) => {
    if (records.length === 0) {
        return (
            <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-secondary)' }}>
                記録がありません。新しいテイスティングを開始しましょう。
            </div>
        );
    }

    return (
        <div className="grid">
            {records.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(record => (
                <div key={record.id} className="card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                        <h3 style={{ margin: 0, color: 'var(--accent-color)' }}>{record.name}</h3>
                        <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                            {new Date(record.date).toLocaleDateString()}
                        </span>
                    </div>

                    <div style={{ fontSize: '0.9rem', marginBottom: '1rem' }}>
                        <div style={{ color: 'var(--text-secondary)' }}>{record.distillery} | {record.region}</div>
                        <div style={{ color: 'var(--text-secondary)' }}>{record.type} | {record.age} | {record.abv}%</div>
                    </div>

                    <div style={{ marginBottom: '1rem' }}>
                        <div style={{ fontWeight: 600, fontSize: '0.8rem', color: 'var(--accent-color)', textTransform: 'uppercase' }}>Nose</div>
                        <div style={{ fontSize: '0.95rem', marginBottom: '0.5rem' }}>{record.notes.nose}</div>

                        <div style={{ fontWeight: 600, fontSize: '0.8rem', color: 'var(--accent-color)', textTransform: 'uppercase' }}>Palate</div>
                        <div style={{ fontSize: '0.95rem', marginBottom: '0.5rem' }}>{record.notes.palate}</div>

                        <div style={{ fontWeight: 600, fontSize: '0.8rem', color: 'var(--accent-color)', textTransform: 'uppercase' }}>Finish</div>
                        <div style={{ fontSize: '0.95rem' }}>{record.notes.finish}</div>
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                        <div style={{ color: 'var(--accent-color)', fontSize: '1.2rem', fontWeight: 'bold' }}>
                            {'★'.repeat(Math.floor(record.ratings.overall)) + (record.ratings.overall % 1 >= 0.5 ? '½' : '')}
                        </div>
                        <button
                            onClick={() => onDelete(record.id)}
                            style={{ background: 'none', border: 'none', color: '#ff4444', cursor: 'pointer', fontSize: '0.8rem' }}
                        >
                            削除
                        </button>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default RecordList;
