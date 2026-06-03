import React, { useState, useMemo } from 'react';
import { PLACES, CATEGORIES, SUB_CATEGORIES, GEOGRAPHY } from '../data/mockData';
import PlaceCard from '../components/PlaceCard';
import { useRouter } from '../context/RouterContext';

export default function SearchPage() {
  const { filters, setFilters, searchQuery } = useRouter();
  const [geoOpen, setGeoOpen] = useState(true);
  const [ratingOpen, setRatingOpen] = useState(true);

  const filtered = useMemo(() => {
    let result = [...PLACES];

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) => p.name.toLowerCase().includes(q) || p.city.toLowerCase().includes(q) || p.country.toLowerCase().includes(q)
      );
    }

    if (filters.category) {
      result = result.filter((p) => p.categories.includes(filters.category!));
    }

    if (filters.subCategory) {
      result = result.filter((p) => p.subCategories.includes(filters.subCategory!));
    }

    if (filters.geography.length > 0) {
      result = result.filter((p) =>
        filters.geography.some(
          (g) => p.country.toLowerCase().includes(g.toLowerCase()) || p.city.toLowerCase().includes(g.toLowerCase())
        )
      );
    }

    if (filters.sortByRating === 'asc') result.sort((a, b) => a.rating - b.rating);
    if (filters.sortByRating === 'desc') result.sort((a, b) => b.rating - a.rating);

    return result;
  }, [filters, searchQuery]);

  const toggleGeo = (geo: string) => {
    const cur = filters.geography;
    setFilters({
      ...filters,
      geography: cur.includes(geo) ? cur.filter((g) => g !== geo) : [...cur, geo],
    });
  };

  const clearFilters = () => {
    setFilters({ category: null, subCategory: null, geography: [], sortByRating: null });
  };

  return (
    <div className="page search-page">
      {/* Filter sidebar */}
      <aside className="filter-sidebar">
        <div className="filter-section">
          <div className="filter-section-title" onClick={() => setGeoOpen(!geoOpen)}>
            ГЕОГРАФИЧЕСКОЕ РАСПОЛОЖЕНИЕ <span>{geoOpen ? '▲' : '▼'}</span>
          </div>
          {geoOpen && (
            <div className="filter-options">
              {GEOGRAPHY.map((geo) => (
                <label key={geo} className="filter-checkbox">
                  <input
                    type="checkbox"
                    checked={filters.geography.includes(geo)}
                    onChange={() => toggleGeo(geo)}
                  />
                  <span>{geo}</span>
                </label>
              ))}
              {filters.geography.length > 0 && (
                <div className="filter-actions">
                  <button className="btn-add">Применить</button>
                  <button className="btn-cancel" onClick={() => setFilters({ ...filters, geography: [] })}>Сброс</button>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="filter-section">
          <div className="filter-section-title" onClick={() => setRatingOpen(!ratingOpen)}>
            ПО РЕЙТИНГУ <span>{ratingOpen ? '▲' : '▼'}</span>
          </div>
          {ratingOpen && (
            <div className="filter-options">
              <label className="filter-radio">
                <input
                  type="radio"
                  name="rating"
                  checked={filters.sortByRating === 'desc'}
                  onChange={() => setFilters({ ...filters, sortByRating: 'desc' })}
                />
                <span>По убыванию</span>
              </label>
              <label className="filter-radio">
                <input
                  type="radio"
                  name="rating"
                  checked={filters.sortByRating === 'asc'}
                  onChange={() => setFilters({ ...filters, sortByRating: 'asc' })}
                />
                <span>По возрастанию</span>
              </label>
            </div>
          )}
        </div>

        {(filters.category || filters.geography.length > 0 || filters.sortByRating) && (
          <button className="btn-clear-all" onClick={clearFilters}>Сбросить все</button>
        )}
      </aside>

      {/* Results */}
      <div className="search-results">
        <div className="results-header">
          <span className="results-count">{filtered.length} мест найдено</span>
          {filters.category && (
            <span className="active-filter-tag">
              {CATEGORIES.find(c => c.id === filters.category)?.label}
              {filters.subCategory && ` › ${Object.values(SUB_CATEGORIES).flat().find(s => s.id === filters.subCategory)?.label}`}
            </span>
          )}
        </div>
        <div className="search-grid">
          {filtered.map((place) => (
            <PlaceCard key={place.id} place={place} />
          ))}
          {filtered.length === 0 && (
            <div className="empty-state">
              <p>По вашему запросу ничего не найдено</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
