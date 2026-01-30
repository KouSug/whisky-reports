import React, { useState } from 'react';
import type { WhiskyRecord } from './types';

interface Props {
    onSave: (record: WhiskyRecord) => void;
    onCancel: () => void;
}

const RecordForm: React.FC<Props> = ({ onSave, onCancel }) => {
    const [formData, setFormData] = useState<Partial<WhiskyRecord>>({
        name: '',
        distillery: '',
        region: '',
        age: '',
        abv: '',
        type: 'Single Malt',
        notes: { nose: '', palate: '', finish: '' },
        ratings: { overall: 3, nose: 3, palate: 3, finish: 3 },
    });

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const newRecord: WhiskyRecord = {
            ...formData as WhiskyRecord,
            id: Math.random().toString(36).substring(2, 11),
            date: new Date().toISOString(),
        };
        onSave(newRecord);
    };

    const handleNoteChange = (key: keyof WhiskyRecord['notes'], value: string) => {
        setFormData(prev => ({
            ...prev,
            notes: { ...prev.notes!, [key]: value }
        }));
    };

    const handleRatingChange = (key: keyof WhiskyRecord['ratings'], value: number) => {
        setFormData(prev => ({
            ...prev,
            ratings: { ...prev.ratings!, [key]: value }
        }));
    };

    return (
        <form className="card" onSubmit={handleSubmit}>
            <h2 style={{ color: 'var(--accent-color)', marginBottom: '1.5rem' }}>新しいテイスティング記録</h2>

            <div className="grid">
                <div className="form-group">
                    <label>銘柄名</label>
                    <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                        placeholder="例: Macallan 12 Years Old"
                    />
                </div>
                <div className="form-group">
                    <label>蒸留所</label>
                    <input
                        type="text"
                        value={formData.distillery}
                        onChange={e => setFormData({ ...formData, distillery: e.target.value })}
                    />
                </div>
            </div>

            <div className="grid">
                <div className="form-group">
                    <label>地域</label>
                    <input
                        type="text"
                        value={formData.region}
                        onChange={e => setFormData({ ...formData, region: e.target.value })}
                    />
                </div>
                <div className="form-group">
                    <label>タイプ</label>
                    <select
                        value={formData.type}
                        onChange={e => setFormData({ ...formData, type: e.target.value })}
                    >
                        <option value="Single Malt">シングルモルト</option>
                        <option value="Blended">ブレンデッド</option>
                        <option value="Bourbon">バーボン</option>
                        <option value="Rye">ライ</option>
                        <option value="Japanese">ジャパニーズ</option>
                        <option value="Other">その他</option>
                    </select>
                </div>
            </div>

            <div className="grid">
                <div className="form-group">
                    <label>熟成年数</label>
                    <input
                        type="text"
                        value={formData.age}
                        onChange={e => setFormData({ ...formData, age: e.target.value })}
                    />
                </div>
                <div className="form-group">
                    <label>度数 (%)</label>
                    <input
                        type="text"
                        value={formData.abv}
                        onChange={e => setFormData({ ...formData, abv: e.target.value })}
                    />
                </div>
            </div>

            <div className="form-group">
                <label>香り (Nose)</label>
                <textarea
                    rows={2}
                    value={formData.notes?.nose}
                    onChange={e => handleNoteChange('nose', e.target.value)}
                />
            </div>

            <div className="form-group">
                <label>味わい (Palate)</label>
                <textarea
                    rows={2}
                    value={formData.notes?.palate}
                    onChange={e => handleNoteChange('palate', e.target.value)}
                />
            </div>

            <div className="form-group">
                <label>余韻 (Finish)</label>
                <textarea
                    rows={2}
                    value={formData.notes?.finish}
                    onChange={e => handleNoteChange('finish', e.target.value)}
                />
            </div>

            <div className="form-group">
                <label>総合評価 (1-5)</label>
                <input
                    type="range"
                    min="1" max="5" step="0.5"
                    value={formData.ratings?.overall}
                    onChange={e => handleRatingChange('overall', parseFloat(e.target.value))}
                />
                <div style={{ textAlign: 'center', color: 'var(--accent-color)' }}>{formData.ratings?.overall} / 5</div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
                <button type="button" className="btn" style={{ backgroundColor: '#444', color: '#fff' }} onClick={onCancel}>キャンセル</button>
                <button type="submit" className="btn">保存する</button>
            </div>
        </form>
    );
};

export default RecordForm;
