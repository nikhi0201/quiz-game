import React, { useEffect, useMemo, useState } from 'react';

// Header component
function Header({ score, total, onRestart }) {
  const btnStyle = {
    padding: '8px 12px',
    borderRadius: 8,
    border: '1px solid #111827',
    background: '#111827',
    color: 'white',
    cursor: 'pointer'
  };

  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '12px auto', maxWidth: 720 }}>
      <h1 style={{ margin: 0 }}>Quiz Game</h1>
      <div>
        <span style={{ marginRight: 12 }}>
          Score: <strong>{score}</strong> / {total}
        </span>
        <button onClick={onRestart} style={btnStyle}>Restart</button>
      </div>
    </div>
  );
}

// Filters component
function Filters({ filters, setFilters, onApply }) {
  const btnStyle = {
    padding: '8px 12px',
    borderRadius: 8,
    border: '1px solid #111827',
    background: '#111827',
    color: 'white',
    cursor: 'pointer'
  };

  const inputStyle = {
    padding: '8px 10px',
    borderRadius: 8,
    border: '1px solid #d1d5db',
    background: 'white'
  };

  function handleSubmit(e) {
    e.preventDefault();
    onApply();
  }

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: 720, margin: '12px auto 18px', display: 'grid', gridTemplateColumns: '1fr 1fr auto', gap: 8 }}>
      <select value={filters.category} onChange={e => setFilters(f => ({ ...f, category: e.target.value }))} style={inputStyle}>
        <option value="">All Categories</option>
        <option value="Technology">Technology</option>
        <option value="Geography">Geography</option>
        <option value="Space">Space</option>
        <option value="Math">Math</option>
        <option value="Web">Web</option>
        <option value="Art">Art</option>
        <option value="CS">CS</option>
      </select>

      <select value={filters.difficulty} onChange={e => setFilters(f => ({ ...f, difficulty: e.target.value }))} style={inputStyle}>
        <option value="">All Difficulties</option>
        <option value="easy">Easy</option>
        <option value="medium">Medium</option>
        <option value="hard">Hard</option>
      </select>

      <button type="submit" style={btnStyle}>Apply</button>
    </form>
  );
}

// Utility function to clean filters
function cleanFilters(f) {
  const out = {};
  if (f.category) out.category = f.category;
  if (f.difficulty) out.difficulty = f.difficulty;
  return out;
}

export { Header, Filters, cleanFilters };
