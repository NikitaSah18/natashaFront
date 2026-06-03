import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { CATEGORIES, SUB_CATEGORIES } from '../data/mockData';

export default function OnboardingModal() {
  const { updateUser, setShowOnboarding, user } = useAuth();
  const [selectedCats, setSelectedCats] = useState<string[]>([]);
  const [selectedSubs, setSelectedSubs] = useState<Record<string, string[]>>({});

  const toggleCat = (id: string) => {
    setSelectedCats((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    );
  };

  const toggleSub = (catId: string, subId: string) => {
    setSelectedSubs((prev) => {
      const cur = prev[catId] || [];
      return {
        ...prev,
        [catId]: cur.includes(subId) ? cur.filter((s) => s !== subId) : [...cur, subId],
      };
    });
  };

  const handleSave = () => {
    updateUser({ categories: selectedCats, subCategories: selectedSubs });
    setShowOnboarding(false);
  };

  const activeCatsWithSubs = selectedCats.filter((c) => SUB_CATEGORIES[c]);

  return (
    <div className="modal-overlay">
      <div className="modal onboarding-modal">
        <h2 className="modal-title">Какой туризм вас интересует?</h2>

        <div className="cat-chips">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              className={`chip ${selectedCats.includes(cat.id) ? 'selected' : ''}`}
              onClick={() => toggleCat(cat.id)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {activeCatsWithSubs.map((catId) => {
          const cat = CATEGORIES.find((c) => c.id === catId)!;
          const subs = SUB_CATEGORIES[catId];
          return (
            <div key={catId} className="subcat-section">
              <div className="subcat-label">{cat.label}: выберите категории</div>
              <div className="subcat-chips">
                {subs.map((sub) => (
                  <button
                    key={sub.id}
                    className={`chip small ${(selectedSubs[catId] || []).includes(sub.id) ? 'selected' : ''}`}
                    onClick={() => toggleSub(catId, sub.id)}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>
            </div>
          );
        })}

        <button className="btn-primary save-btn" onClick={handleSave}>
          Сохранить выбор
        </button>
      </div>
    </div>
  );
}
