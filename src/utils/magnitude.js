export function getMagnitudeLevel(magnitude) {
  if (magnitude == null) return { label: 'Unknown', background: '#E0E0E0', color: '#1A1A1A' }
  if (magnitude < 3) return { label: 'Minor', background: '#FDE0DC', color: '#7D1717' }
  if (magnitude < 4.5) return { label: 'Light', background: '#F4A29A', color: '#5A0F0F' }
  if (magnitude < 6) return { label: 'Moderate', background: '#C62828', color: '#FFFFFF' }
  return { label: 'Strong', background: '#5A0F0F', color: '#FFFFFF' }
}