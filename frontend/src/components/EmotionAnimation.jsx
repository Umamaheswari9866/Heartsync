import React from 'react';
const motionCopy = {
  hug: 'A little closer… a warm embrace.', love: 'Sending love across the distance.', hands: 'Your hands find each other.', here: 'I am right here with you.', heartbeat: 'Two hearts, one rhythm.', miss: 'Reaching for you, even from far away.', kiss: 'A kiss sent across the stars.', cuddle: 'A little comfort, wrapped in love.'
};
export default function EmotionAnimation({ emotion, onDone }) {
  if (!emotion) return null;
  const label = motionCopy[emotion] || 'A feeling, shared between two hearts.';
  return <div className={`emotion-overlay motion-${emotion}`}>
    <div className="motion-stars" aria-hidden="true">✦　·　✧　·　✦　·　✧</div>
    <div className="motion-stage"><div className="motion-person left-person"><span className="person-head"/><span className="person-body"/></div><div className="motion-symbol">{emotion === 'heartbeat' ? '💓' : emotion === 'hands' ? '🫶' : emotion === 'here' ? '✨' : emotion === 'miss' ? '💌' : emotion === 'kiss' ? '💋' : emotion === 'cuddle' ? '💕' : emotion === 'hug' ? '🤗' : '❤️'}</div><div className="motion-person right-person"><span className="person-head"/><span className="person-body"/></div></div>
    <div className="motion-title">{label}</div><div className="motion-subtitle">HeartSync · just between you two</div><button className="motion-close" onClick={onDone}>Back to your hearts</button>
  </div>;
}
