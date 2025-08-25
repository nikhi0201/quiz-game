import React from 'react'


export default function QuestionCard({
q,
index,
total,
timeLeft,
onSelect,
lockedChoice
}) {
return (
<div style={{
maxWidth: 720,
margin: '0 auto',
padding: '1.5rem',
border: '1px solid #e5e7eb',
borderRadius: 12,
boxShadow: '0 6px 16px rgba(0,0,0,0.05)'
}}>
<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
<h2 style={{ margin: 0 }}>Question {index + 1} / {total}</h2>
<div aria-live="polite" style={{ fontWeight: 600 }}>⏳ {timeLeft}s</div>
</div>
<p style={{ fontSize: 18 }}>
<strong>{q.category}</strong> · <em>{q.difficulty}</em>
</p>
<h3 style={{ marginTop: 8 }}>{q.question}</h3>
<div style={{ marginTop: 16 }}>
{q.options.map((opt, i) => {
const isLocked = Boolean(lockedChoice)
const isSelected = lockedChoice === opt
return (
<button
key={i}
onClick={() => !isLocked && onSelect(opt)}
style={{
width: '100%',
textAlign: 'left',
padding: '12px 14px',
marginBottom: 10,
borderRadius: 10,
border: '1px solid #d1d5db',
background: isSelected ? '#eef2ff' : 'white',
cursor: isLocked ? 'not-allowed' : 'pointer',
transition: 'transform 80ms ease-in-out'
}}
>
{String.fromCharCode(65 + i)}. {opt}
</button>
)
})}
</div>
</div>
)
}