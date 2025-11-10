import { useState } from 'react';

const categories = [
  { id: 'action', name: 'Action', icon: '💥', keywords: ['action', 'fight', 'hero'] },
  { id: 'comedy', name: 'Comedy', icon: '😂', keywords: ['comedy', 'funny', 'laugh'] },
  { id: 'drama', name: 'Drama', icon: '🎭', keywords: ['drama', 'story', 'life'] },
  { id: 'horror', name: 'Horror', icon: '👻', keywords: ['horror', 'scary', 'ghost'] },
  { id: 'romance', name: 'Romance', icon: '💕', keywords: ['love', 'romance', 'romantic'] },
  { id: 'sci-fi', name: 'Sci-Fi', icon: '🚀', keywords: ['space', 'future', 'science'] },
  { id: 'thriller', name: 'Thriller', icon: '🔪', keywords: ['thriller', 'suspense', 'mystery'] },
  { id: 'animation', name: 'Animation', icon: '🎨', keywords: ['animation', 'animated', 'cartoon'] },
  { id: 'adventure', name: 'Adventure', icon: '🗺️', keywords: ['adventure', 'journey', 'quest'] },
  { id: 'fantasy', name: 'Fantasy', icon: '🧙', keywords: ['magic', 'fantasy', 'wizard'] }
];

function CategoryFilter({ onCategorySelect, selectedCategory }) {
  return (
    <div className="category-filter">
      <h3 className="category-title">Browse by Category</h3>
      <div className="category-list">
        {categories.map((category) => (
          <button
            key={category.id}
            className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
            onClick={() => onCategorySelect(category)}
          >
            <span className="category-icon">{category.icon}</span>
            <span className="category-name">{category.name}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

export default CategoryFilter;
