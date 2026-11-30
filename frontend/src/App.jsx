
import React, { useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import ChatBox from './components/ChatBox.jsx';

const API = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const emotions = [
  { id: 'hug', icon: '🤗', title: 'Hug', desc: 'A warm embrace' },
  { id: 'love', icon: '❤️', title: 'Send love', desc: 'A heart for you' },
  { id: 'hands', icon: '🫶', title: 'Hold hands', desc: 'Together, gently' },
  { id: 'here', icon: '✨', title: "I'm here", desc: 'You are not alone' },
  { id: 'heartbeat', icon: '💓', title: 'Heartbeat', desc: 'Feel my rhythm' },
  { id: 'miss', icon: '💌', title: 'Miss you', desc: 'Across the distance' },
  { id: 'kiss', icon: '💋', title: 'Kiss', desc: 'A kiss for you' },
  { id: 'cuddle', icon: '🥰', title: 'Cuddle', desc: 'A little comfort' }
];

const avatars = [
  '🧑🏻‍🚀', '👩🏻‍🚀', '🧸', '🐻', '🐰',
  '🦊', '🐱', '🌙', '💗', '✨'
];


function EmotionAnimation({ emotion, onDone }) {
  const captions = {
    hug: 'A warm hug, just for you',
    love: 'A little love, sent your way',
    hands: 'Holding hands across the distance',
    here: 'I am right here with you',
    heartbeat: 'Two hearts, one rhythm',
    miss: 'Missing you, until we meet',
    kiss: 'A kiss across the distance',
    cuddle: 'Stay close, stay cozy'
  };

  useEffect(() => {
    if (!emotion) return;
    const timer = setTimeout(() => onDone?.(), 6000);
    return () => clearTimeout(timer);
  }, [emotion, onDone]);

  if (!emotion) return null;

  return (
    <div className={`hs-emotion-overlay hs-${emotion}`} aria-live="polite">
      <style>{`
        .hs-emotion-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background:
            radial-gradient(circle at 50% 43%, rgba(125,48,111,.34), transparent 48%),
            radial-gradient(ellipse at center, #27132f 0%, #100817 72%, #08040c 100%);
          animation: hsFadeIn .45s ease both;
        }

        .hs-scene {
          width: min(96vw, 760px);
          height: min(76vh, 570px);
          position: relative;
          overflow: hidden;
        }

        .hs-glow {
          position: absolute;
          left: 50%;
          top: 55%;
          width: 280px;
          height: 180px;
          transform: translate(-50%, -50%);
          border-radius: 50%;
          background: rgba(255, 104, 195, .13);
          filter: blur(65px);
          animation: hsGlow 3s ease-in-out infinite;
        }

        .hs-person {
          position: absolute;
          width: 36%;
          height: 77%;
          bottom: 9%;
          transform-origin: 50% 90%;
          filter: drop-shadow(0 12px 18px rgba(0,0,0,.2));
          transition: transform 1.25s cubic-bezier(.2,.8,.2,1);
        }

        .hs-boy {
          left: 5%;
          transform: translateX(0) rotate(-2deg);
        }

        .hs-girl {
          right: 5%;
          transform: translateX(0) rotate(2deg);
        }

        .hs-person svg {
          width: 100%;
          height: 100%;
          overflow: visible;
        }

        .hs-arm {
          transform-box: fill-box;
          transform-origin: 18% 15%;
          transition: transform 1s cubic-bezier(.2,.8,.2,1);
        }

        .hs-heart {
          position: absolute;
          left: 50%;
          top: 16%;
          z-index: 5;
          transform: translateX(-50%);
          font-size: clamp(42px, 8vw, 78px);
          filter: drop-shadow(0 0 20px rgba(255,112,200,.75));
          animation: hsHeartBeat 1.1s ease-in-out infinite;
        }

        .hs-caption {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 3%;
          z-index: 8;
          text-align: center;
          color: #ffe0f5;
          text-transform: uppercase;
          letter-spacing: .14em;
          font-size: clamp(10px, 2vw, 13px);
          padding: 0 12px;
          text-shadow: 0 0 14px rgba(255,123,210,.6);
        }

        .hs-floor {
          position: absolute;
          bottom: 8%;
          left: 50%;
          width: 60%;
          height: 20px;
          transform: translateX(-50%);
          border-radius: 50%;
          background: rgba(248,131,208,.14);
          filter: blur(12px);
        }

        /* HUG: walk in, wrap arms, hold and sway */
        .hs-hug .hs-boy {
          animation: hsNaturalHugBoy 6s ease-in-out both;
        }

        .hs-hug .hs-girl {
          animation: hsNaturalHugGirl 6s ease-in-out both;
        }

        .hs-hug .boy-arm-left {
          animation: hsBoyWrap 6s ease-in-out both;
        }

        .hs-hug .boy-arm-right {
          animation: hsBoyWrapOther 6s ease-in-out both;
        }

        .hs-hug .girl-arm-left {
          animation: hsGirlWrap 6s ease-in-out both;
        }

        .hs-hug .girl-arm-right {
          animation: hsGirlWrapOther 6s ease-in-out both;
        }

        .hs-hug .hs-heart {
          animation: hsHeartFloat 2s ease-in-out infinite;
        }

        /* HOLD HANDS: reach, join, remain connected and swing */
        .hs-hands .hs-boy {
          transform: translateX(35%);
          animation: hsHandSwing 2.5s 2.1s ease-in-out infinite;
        }

        .hs-hands .hs-girl {
          transform: translateX(-35%);
          animation: hsHandSwing 2.5s 2.1s ease-in-out infinite reverse;
        }

        .hs-hands .boy-arm-right {
          animation: hsReachRight 1.2s .65s ease-in-out both;
        }

        .hs-hands .girl-arm-left {
          animation: hsReachLeft 1.2s .65s ease-in-out both;
        }

        .hs-joined-hands {
          position: absolute;
          left: 50%;
          top: 54%;
          z-index: 7;
          width: clamp(115px, 25vw, 190px);
          transform: translate(-50%, -50%) scale(.1);
          opacity: 0;
          filter: drop-shadow(0 0 16px #ff94d5);
        }
        .hs-joined-hands svg { width: 100%; display: block; overflow: visible; }

        .hs-hands .hs-joined-hands {
          animation: hsHandsJoin .7s 1.25s ease-out forwards,
                     hsHandsPulse 2.5s 2s ease-in-out infinite;
        }

        .hs-hands .hs-heart {
          top: 15%;
        }

        /* LOVE: one character presents a glowing heart */
        .hs-love .hs-boy {
          animation: hsOfferLove 1.4s .5s ease-in-out both;
        }

        .hs-love .hs-girl {
          animation: hsReceiveLove 1.4s .5s ease-in-out both;
        }

        .hs-love .hs-heart {
          animation: hsLoveHeart 2.3s ease-in-out infinite;
        }

        .hs-love .hs-love-heart {
          position: absolute;
          left: 50%;
          top: 47%;
          z-index: 7;
          font-size: clamp(38px, 7vw, 65px);
          opacity: 0;
          transform: translate(-50%, 30px) scale(.2);
          animation: hsHeartGift 1s 1.15s ease-out forwards,
                     hsGiftFloat 2s 2.2s ease-in-out infinite;
        }

        /* I'M HERE: a gentle reassuring shoulder embrace */
        .hs-here .hs-boy {
          transform: translateX(32%) rotate(3deg);
        }

        .hs-here .hs-girl {
          transform: translateX(-32%) rotate(-3deg);
        }

        .hs-here .boy-arm-right {
          animation: hsComfortArm 1.2s .7s ease-in-out both;
        }

        .hs-here .hs-person {
          animation: hsComfortSway 3s 1.7s ease-in-out infinite;
        }

        .hs-here .hs-heart {
          animation: hsHeartFloat 2s ease-in-out infinite;
        }

        /* HEARTBEAT: synchronized body and heart pulses */
        .hs-heartbeat .hs-person {
          animation: hsBodyBeat 1.2s ease-in-out infinite;
        }

        .hs-heartbeat .hs-heart {
          animation: hsHeartBeat .72s ease-in-out infinite;
        }

        .hs-heartbeat .hs-heart-ring {
          position: absolute;
          left: 50%;
          top: 39%;
          width: 80px;
          height: 80px;
          border: 1px solid rgba(255,130,210,.5);
          border-radius: 50%;
          transform: translate(-50%, -50%);
          animation: hsRing 1.5s ease-out infinite;
        }

        /* MISS YOU: reach from far away toward a glowing bridge */
        .hs-miss .hs-boy {
          animation: hsMissReachBoy 2.2s ease-in-out infinite;
        }

        .hs-miss .hs-girl {
          animation: hsMissReachGirl 2.2s ease-in-out infinite;
        }

        .hs-miss .boy-arm-right {
          animation: hsReachRight 1.2s .6s ease-in-out both;
        }

        .hs-miss .girl-arm-left {
          animation: hsReachLeft 1.2s .6s ease-in-out both;
        }

        .hs-miss .hs-heart {
          top: 38%;
          animation: hsBridgeHeart 2s ease-in-out infinite;
        }

        /* KISS: approach, lean, pause, then ease back */
        .hs-kiss .hs-boy {
          animation: hsKissBoy 6s ease-in-out both;
        }

        .hs-kiss .hs-girl {
          animation: hsKissGirl 6s ease-in-out both;
        }

        .hs-kiss .boy-arm-right {
          animation: hsKissBoyArm 6s ease-in-out both;
        }

        .hs-kiss .girl-arm-left {
          animation: hsKissGirlArm 6s ease-in-out both;
        }

        .hs-kiss .hs-open-eye { animation: hsKissEyes 6s ease-in-out both; }
        .hs-kiss .hs-closed-eye { animation: hsKissClosedEyes 6s ease-in-out both; }

        .hs-kiss .hs-heart {
          animation: hsHeartFloat 2s ease-in-out infinite;
        }

        /* CUDDLE: sit/lean together with a wrapped arm */
        .hs-cuddle .hs-boy {
          transform: translateX(50%) rotate(7deg);
          animation: hsCuddleBody 3s 1.2s ease-in-out infinite;
        }

        .hs-cuddle .hs-girl {
          transform: translateX(-50%) rotate(-7deg);
          animation: hsCuddleBody 3s 1.2s ease-in-out infinite reverse;
        }

        .hs-cuddle .boy-arm-right {
          animation: hsBoyWrap 1.2s .8s ease-in-out both;
        }

        .hs-cuddle .girl-arm-left {
          animation: hsGirlWrap 1.2s .8s ease-in-out both;
        }

        .hs-cuddle .hs-heart {
          animation: hsHeartFloat 2s ease-in-out infinite;
        }

        @keyframes hsFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes hsGlow {
          0%,100% { opacity: .55; scale: .9; }
          50% { opacity: 1; scale: 1.15; }
        }

        @keyframes hsHeartBeat {
          0%,100% { scale: .88; }
          35% { scale: 1.18; }
          55% { scale: 1.05; }
        }

        @keyframes hsHeartFloat {
          0%,100% { translate: 0 0; scale: .95; }
          50% { translate: 0 -13px; scale: 1.08; }
        }

        @keyframes hsNaturalHugBoy {
          0% { transform: translateX(0) rotate(0); }
          24% { transform: translateX(38%) rotate(3deg); }
          38%, 84% { transform: translateX(56%) rotate(7deg); }
          60% { transform: translateX(56%) rotate(5deg) translateY(-3px); }
          100% { transform: translateX(0) rotate(0); }
        }

        @keyframes hsNaturalHugGirl {
          0% { transform: translateX(0) rotate(0); }
          24% { transform: translateX(-38%) rotate(-3deg); }
          38%, 84% { transform: translateX(-56%) rotate(-7deg); }
          60% { transform: translateX(-56%) rotate(-5deg) translateY(-3px); }
          100% { transform: translateX(0) rotate(0); }
        }

        @keyframes hsBoyWrap {
          0%, 20% { transform: rotate(0); }
          38%, 84% { transform: rotate(-112deg) translateX(-20px); }
          100% { transform: rotate(0); }
        }

        @keyframes hsBoyWrapOther {
          0%, 20% { transform: rotate(0); }
          38%, 84% { transform: rotate(105deg) translateX(-16px); }
          100% { transform: rotate(0); }
        }

        @keyframes hsGirlWrap {
          0%, 20% { transform: rotate(0); }
          38%, 84% { transform: rotate(112deg) translateX(-18px); }
          100% { transform: rotate(0); }
        }

        @keyframes hsGirlWrapOther {
          0%, 20% { transform: rotate(0); }
          38%, 84% { transform: rotate(-105deg) translateX(-18px); }
          100% { transform: rotate(0); }
        }

        @keyframes hsReachRight {
          0% { transform: rotate(0); }
          100% { transform: rotate(48deg) translateX(15px); }
        }

        @keyframes hsReachLeft {
          0% { transform: rotate(0); }
          100% { transform: rotate(-48deg) translateX(15px); }
        }

        @keyframes hsHandsJoin {
          0% { opacity: 0; transform: translate(-50%,-50%) scale(.1); }
          70% { opacity: 1; transform: translate(-50%,-50%) scale(1.18); }
          100% { opacity: 1; transform: translate(-50%,-50%) scale(1); }
        }

        @keyframes hsHandsPulse {
          0%,100% { scale: 1; }
          50% { scale: 1.08; }
        }

        @keyframes hsHandSwing {
          0%,100% { rotate: 0deg; }
          50% { rotate: 2deg; }
        }

        @keyframes hsOfferLove {
          0% { translate: 0 0; }
          100% { translate: 14% -4%; }
        }

        @keyframes hsReceiveLove {
          0% { translate: 0 0; }
          100% { translate: -14% -4%; }
        }

        @keyframes hsHeartGift {
          0% { opacity: 0; transform: translate(-50%,30px) scale(.2); }
          75% { opacity: 1; transform: translate(-50%,-12px) scale(1.2); }
          100% { opacity: 1; transform: translate(-50%,-20px) scale(1); }
        }

        @keyframes hsGiftFloat {
          0%,100% { translate: 0 0; }
          50% { translate: 0 -14px; }
        }

        @keyframes hsComfortArm {
          0% { transform: rotate(0); }
          100% { transform: rotate(-60deg) translateX(15px); }
        }

        @keyframes hsComfortSway {
          0%,100% { translate: 0 0; }
          50% { translate: 0 -4px; }
        }

        @keyframes hsBodyBeat {
          0%,100% { scale: 1; }
          45% { scale: 1.025; }
        }

        @keyframes hsRing {
          0% { opacity: .7; scale: .5; }
          100% { opacity: 0; scale: 2.2; }
        }

        @keyframes hsMissReachBoy {
          0%,100% { translate: 0 0; }
          50% { translate: 8% -3%; }
        }

        @keyframes hsMissReachGirl {
          0%,100% { translate: 0 0; }
          50% { translate: -8% -3%; }
        }

        @keyframes hsBridgeHeart {
          0%,100% { translate: -50% 0; scale: .9; }
          50% { translate: -50% -18px; scale: 1.15; }
        }

        @keyframes hsKissBoy {
          0% { transform: translateX(0) rotate(0); }
          28% { transform: translateX(42%) rotate(5deg); }
          42%, 66% { transform: translateX(56%) rotate(12deg); }
          76% { transform: translateX(46%) rotate(5deg); }
          100% { transform: translateX(0) rotate(0); }
        }

        @keyframes hsKissGirl {
          0% { transform: translateX(0) rotate(0); }
          28% { transform: translateX(-42%) rotate(-5deg); }
          42%, 66% { transform: translateX(-56%) rotate(-12deg); }
          76% { transform: translateX(-46%) rotate(-5deg); }
          100% { transform: translateX(0) rotate(0); }
        }

        @keyframes hsKissBoyArm {
          0%, 28% { transform: rotate(0); }
          42%, 66% { transform: rotate(-100deg) translateX(-15px); }
          76% { transform: rotate(-45deg) translateX(-5px); }
          100% { transform: rotate(0); }
        }

        @keyframes hsKissGirlArm {
          0%, 28% { transform: rotate(0); }
          42%, 66% { transform: rotate(100deg) translateX(-15px); }
          76% { transform: rotate(45deg) translateX(-5px); }
          100% { transform: rotate(0); }
        }

        @keyframes hsKissEyes {
          0%, 34%, 76%, 100% { opacity: 1; }
          42%, 66% { opacity: 0; }
        }

        @keyframes hsKissClosedEyes {
          0%, 34%, 76%, 100% { opacity: 0; }
          42%, 66% { opacity: 1; }
        }

        @keyframes hsCuddleBody {
          0%,100% { translate: 0 0; }
          50% { translate: 0 -5px; }
        }

        @media (max-width: 560px) {
          .hs-scene { height: 66vh; }
          .hs-person { width: 43%; height: 70%; bottom: 11%; }
          .hs-boy { left: 0; }
          .hs-girl { right: 0; }
          .hs-caption { bottom: 2%; }
        }

        @media (prefers-reduced-motion: reduce) {
          .hs-person, .hs-heart, .hs-joined-hands {
            animation-duration: 3s !important;
          }
        }
      `}</style>

      <div className="hs-scene">
        <div className="hs-glow" />
        <div className="hs-floor" />

        <div className="hs-heart">
          {emotion === 'hands' ? '♡' :
           emotion === 'kiss' ? '💋' :
           emotion === 'heartbeat' ? '💓' :
           emotion === 'miss' ? '💌' : '♡'}
        </div>

        {emotion === 'heartbeat' && <div className="hs-heart-ring" />}

        {emotion === 'hands' && (
          <div className="hs-joined-hands" aria-label="Their hands are joined">
            <svg viewBox="0 0 190 100" role="img" aria-label="Two hands holding each other">
              <defs>
                <linearGradient id="handSkinA" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0%" stopColor="#f4c49e" />
                  <stop offset="100%" stopColor="#d99570" />
                </linearGradient>
                <linearGradient id="handSkinB" x1="0" x2="1" y1="0" y2="1">
                  <stop offset="0%" stopColor="#ffd2b3" />
                  <stop offset="100%" stopColor="#e9a27e" />
                </linearGradient>
              </defs>
              <path d="M4 62 Q26 42 54 52 L77 66 Q86 72 78 82 Q72 88 62 82 L39 71 L24 89 Q12 91 4 80Z" fill="url(#handSkinA)" stroke="#c57f68" strokeWidth="2" />
              <path d="M186 62 Q164 42 136 52 L113 66 Q104 72 112 82 Q118 88 128 82 L151 71 L166 89 Q178 91 186 80Z" fill="url(#handSkinB)" stroke="#ce8d75" strokeWidth="2" />
              <path d="M56 52 Q73 42 90 52 Q100 59 109 52 Q120 43 135 52 L130 65 Q117 72 106 66 Q95 61 85 68 Q73 74 62 65Z" fill="#f5c49d" stroke="#c9826a" strokeWidth="2" />
              <path d="M76 60 Q87 49 98 59 Q106 67 115 59" fill="none" stroke="#b97661" strokeWidth="3" strokeLinecap="round" />
              <path d="M82 73 Q96 81 108 73" fill="none" stroke="#f8d2b6" strokeWidth="3" strokeLinecap="round" />
            </svg>
          </div>
        )}

        {emotion === 'love' && (
          <div className="hs-love-heart">💗</div>
        )}

        <div className="hs-person hs-boy">
          <svg viewBox="0 0 200 360" role="img" aria-label="Illustrated boy">
            <defs>
              <linearGradient id="boyShirt" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#7998e0" />
                <stop offset="100%" stopColor="#425b9c" />
              </linearGradient>
            </defs>

            <path d="M53 143 Q100 118 147 143 L168 253 Q100 280 32 253Z"
              fill="url(#boyShirt)" />

            <g className="hs-arm boy-arm-left">
              <path d="M51 154 Q20 174 29 223"
                fill="none" stroke="#d99a70" strokeWidth="23" strokeLinecap="round" />
              <circle cx="29" cy="224" r="12" fill="#d99a70" />
            </g>

            <g className="hs-arm boy-arm-right">
              <path d="M149 154 Q179 176 172 223"
                fill="none" stroke="#d99a70" strokeWidth="23" strokeLinecap="round" />
              <circle cx="172" cy="224" r="12" fill="#d99a70" />
            </g>

            <path d="M53 251 L83 251 L77 330 L48 330Z" fill="#273852" />
            <path d="M117 251 L147 251 L154 330 L124 330Z" fill="#273852" />
            <path d="M43 329 L83 329 L83 342 L29 342Z" fill="#171725" />
            <path d="M124 329 L160 329 L164 342 L118 342Z" fill="#171725" />

            <ellipse cx="100" cy="75" rx="49" ry="55" fill="#d99a70" />

            <path d="M52 77 Q43 20 98 13 Q151 13 151 73
              Q135 48 119 40 Q91 59 57 49Z" fill="#39243a" />
            <path d="M60 46 Q81 29 98 37 Q122 25 145 50"
              fill="none" stroke="#513047" strokeWidth="8" strokeLinecap="round" />

            <ellipse className="hs-open-eye" cx="80" cy="80" rx="4" ry="5" fill="#34202b" />
            <ellipse className="hs-open-eye" cx="120" cy="80" rx="4" ry="5" fill="#34202b" />
            <path className="hs-closed-eye" d="M73 81 Q80 87 87 81 M113 81 Q120 87 127 81" fill="none" stroke="#34202b" strokeWidth="3" strokeLinecap="round" opacity="0" />
            <path d="M91 92 Q100 99 109 92" fill="none" stroke="#9c594e" strokeWidth="3" strokeLinecap="round" />
            <path d="M78 109 Q100 125 123 109" fill="none" stroke="#984d52" strokeWidth="4" strokeLinecap="round" />
            <circle cx="70" cy="98" r="7" fill="#e78d8a" opacity=".3" />
            <circle cx="130" cy="98" r="7" fill="#e78d8a" opacity=".3" />
          </svg>
        </div>

        <div className="hs-person hs-girl">
          <svg viewBox="0 0 200 360" role="img" aria-label="Illustrated girl">
            <defs>
              <linearGradient id="girlShirt" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#e68ac1" />
                <stop offset="100%" stopColor="#ad4d89" />
              </linearGradient>
            </defs>

            <path d="M46 143 Q100 121 154 143 L168 248 Q100 278 32 248Z"
              fill="url(#girlShirt)" />

            <g className="hs-arm girl-arm-left">
              <path d="M49 154 Q20 175 28 222"
                fill="none" stroke="#f0b98e" strokeWidth="23" strokeLinecap="round" />
              <circle cx="28" cy="223" r="12" fill="#f0b98e" />
            </g>

            <g className="hs-arm girl-arm-right">
              <path d="M151 154 Q180 177 174 222"
                fill="none" stroke="#f0b98e" strokeWidth="23" strokeLinecap="round" />
              <circle cx="174" cy="223" r="12" fill="#f0b98e" />
            </g>

            <path d="M50 248 L83 248 L77 330 L48 330Z" fill="#58344f" />
            <path d="M117 248 L150 248 L154 330 L124 330Z" fill="#58344f" />
            <path d="M43 329 L83 329 L83 342 L29 342Z" fill="#251a2b" />
            <path d="M124 329 L160 329 L164 342 L118 342Z" fill="#251a2b" />

            <path d="M51 77 Q38 10 101 9 Q163 15 151 102
              L148 199 Q130 174 125 128 Q92 149 65 128
              Q57 163 46 193 L42 109Z" fill="#5b2c47" />

            <ellipse cx="100" cy="76" rx="47" ry="54" fill="#f0b98e" />

            <path d="M53 66 Q60 18 102 17 Q138 19 147 57
              Q128 43 118 39 Q91 59 58 48Z" fill="#5b2c47" />

            <ellipse className="hs-open-eye" cx="80" cy="81" rx="4" ry="5" fill="#422532" />
            <ellipse className="hs-open-eye" cx="120" cy="81" rx="4" ry="5" fill="#422532" />
            <path className="hs-closed-eye" d="M73 82 Q80 88 87 82 M113 82 Q120 88 127 82" fill="none" stroke="#422532" strokeWidth="3" strokeLinecap="round" opacity="0" />
            <path d="M91 93 Q100 100 109 93" fill="none" stroke="#b66c65" strokeWidth="3" strokeLinecap="round" />
            <path d="M77 109 Q101 127 124 109" fill="none" stroke="#c56e78" strokeWidth="4" strokeLinecap="round" />
            <circle cx="69" cy="99" r="8" fill="#ef8e9b" opacity=".34" />
            <circle cx="131" cy="99" r="8" fill="#ef8e9b" opacity=".34" />
          </svg>
        </div>

        <div className="hs-caption">
          {captions[emotion] || captions.love}
        </div>
      </div>
    </div>
  );
}

function TouchHeartPulse({ point, active, bpm }) {
  if (!point) return null;
  return (
    <div className={`touch-heart-pulse ${active ? 'pulse-active' : ''}`} style={{left:point.x,top:point.y}} aria-hidden="true">
      <span className="touch-heart-icon">♡</span>
      <span className="touch-heart-rate">{bpm} <small>BPM</small></span>
    </div>
  );
}

export default function App() {
  const [page, setPage] = useState('landing');
  const [modal, setModal] = useState('');
  const [name, setName] = useState('');
  const [codeInput, setCodeInput] = useState('');
  const [roomCode, setRoomCode] = useState('');
  const [avatar, setAvatar] = useState('🧑🏻‍🚀');
  const [partner, setPartner] = useState(null);
  const [online, setOnline] = useState(false);
  const [socketConnected, setSocketConnected] = useState(false);
  const [joining, setJoining] = useState(false);
  const [animation, setAnimation] = useState(null);
  const [messages, setMessages] = useState([]);
  const [typing, setTyping] = useState(false);
  const [history, setHistory] = useState([]);
  const [error, setError] = useState('');
  const [inviteStatus, setInviteStatus] = useState('');
  const [touchPoint, setTouchPoint] = useState(null);
  const [touchPulseActive, setTouchPulseActive] = useState(false);
  const [touchPulseRate, setTouchPulseRate] = useState(72);
  const pulseTimerRef = useRef(null);
  const pressureTimerRef = useRef(null);
  const touchStartRef = useRef(null);
  const lastPressureRef = useRef(0.5);

  const socketRef = useRef(null);
  const roomRef = useRef('');
  const nameRef = useRef('');

  useEffect(() => {
    const invitedCode = new URLSearchParams(window.location.search).get('room');
    if (invitedCode) {
      setCodeInput(invitedCode.toUpperCase());
      setModal('join');
      setPage('landing');
    }
  }, []);

  useEffect(() => {
    const socket = io(API, {
      transports: [ 'polling'],
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 1000
    });

    socketRef.current = socket;

    socket.on('connect', () => {
      setSocketConnected(true);
      setError('');

      if (roomRef.current) {
        socket.emit('join-room', {
          code: roomRef.current,
          name: nameRef.current,
          avatar
        });
      }
    });

    socket.on('disconnect', () => {
      setSocketConnected(false);
      setOnline(false);
    });

    socket.on('connect_error', () => {
      setSocketConnected(false);
    });

    socket.on('presence', snapshot => {
      const other = snapshot.members?.find(member => member.id !== socket.id);

      setPartner(other || null);
      setOnline(Boolean(other));

      if (snapshot.connected) {
        setPage('world');
      } else if (roomRef.current) {
        setPage('waiting');
      }
    });

    socket.on('emotion', payload => {
      if (payload?.emotion) {
        setAnimation(payload.emotion);
        addHistory(`${payload.sender || 'Your person'} sent ${payload.emotion}`);
      }
    });

    socket.on('chat-message', payload => {
      setMessages(previous =>
        previous.some(message => message.id === payload.id)
          ? previous
          : [...previous, payload]
      );
    });

    socket.on('typing', payload => {
      setTyping(Boolean(payload.isTyping));
    });

    socket.on('heartbeat', payload => {
      setAnimation('heartbeat');
      addHistory(`${payload.sender || 'Your person'} shared a heartbeat`);
    });

    socket.on('character', payload => {
      if (payload.sender !== nameRef.current) {
        setPartner(previous =>
          previous ? { ...previous, avatar: payload.avatar } : previous
        );
      }
    });

    socket.on('room-error', payload => {
      setJoining(false);
      setError(
        typeof payload === 'string'
          ? payload
          : payload?.error || 'Unable to connect to the room.'
      );
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  function addHistory(line) {
    setHistory(previous => [
      {
        line,
        time: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit'
        })
      },
      ...previous
    ].slice(0, 12));
  }

  function startRoom(kind) {
    setError('');
    setCodeInput('');
    setJoining(false);
    setModal(kind);
  }

  function validateName() {
    const cleanName = name.trim();

    if (!cleanName) {
      setError('Please enter your name first.');
      return false;
    }

    nameRef.current = cleanName;
    return true;
  }

  function createRoom() {
    if (joining) return;

    if (!validateName()) return;

    const socket = socketRef.current;

    if (!socket || !socket.connected) {
      setError('Server is not connected. Start the backend and try again.');
      return;
    }

    setError('');
    setJoining(true);

    socket.timeout(8000).emit(
      'create-room',
      {
        name: name.trim(),
        avatar
      },
      (timeoutError, result) => {
        setJoining(false);

        if (timeoutError) {
          setError('The server did not respond. Please check your backend.');
          return;
        }

        if (!result?.ok || !result.code) {
          setError(result?.error || 'Room creation failed. Try again.');
          return;
        }

        const code = String(result.code).toUpperCase();

        roomRef.current = code;
        setRoomCode(code);
        setPartner(null);
        setOnline(false);
        setMessages([]);
        setHistory([]);
        setError('');
        setModal('');
        setPage('waiting');
      }
    );
  }

  function joinRoom() {
    if (joining) return;

    if (!validateName()) return;

    const code = codeInput.trim().toUpperCase();

    if (!code) {
      setError('Please enter the invitation code.');
      return;
    }

    const socket = socketRef.current;

    if (!socket || !socket.connected) {
      setError('Server is not connected. Start the backend and try again.');
      return;
    }

    setError('');
    setJoining(true);

    socket.timeout(8000).emit(
      'join-room',
      {
        code,
        name: name.trim(),
        avatar
      },
      (timeoutError, result) => {
        setJoining(false);

        if (timeoutError) {
          setError('The server did not respond. Please check your backend.');
          return;
        }

        if (!result?.ok) {
          setError(result?.error || 'Unable to join this room.');
          return;
        }

        const joinedCode = String(result.code || code).toUpperCase();

        roomRef.current = joinedCode;
        setRoomCode(joinedCode);
        setMessages([]);
        setHistory([]);

        const other = result.snapshot?.members?.find(
          member => member.id !== socket.id
        );

        setPartner(other || null);
        setOnline(Boolean(result.snapshot?.connected));
        setModal('');
        setError('');
        setPage(result.snapshot?.connected ? 'world' : 'waiting');
      }
    );
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (modal === 'create') {
      createRoom();
    } else if (modal === 'join') {
      joinRoom();
    }
  }

  function sendEmotion(id) {
    if (!online) {
      setError('Connect with your person first to send a feeling.');
      return;
    }

    setAnimation(id);
    addHistory(`You sent ${id}`);

    socketRef.current?.emit('emotion', {
      code: roomCode,
      emotion: id,
      sender: name || 'You'
    });
  }

  function sendMessage(message) {
    if (!roomCode || !socketRef.current?.connected) return;

    socketRef.current.emit('chat-message', {
      code: roomCode,
      message,
      sender: name || 'You'
    });
  }

  function shareHeartbeat() {
    if (!online) return;

    socketRef.current?.emit('heartbeat', {
      code: roomCode,
      sender: name || 'You'
    });

    setAnimation('heartbeat');
    addHistory('You shared a heartbeat');
  }

  function selectAvatar(choice) {
    setAvatar(choice);

    if (roomCode && socketRef.current?.connected) {
      socketRef.current.emit('character', {
        code: roomCode,
        sender: name,
        avatar: choice
      });
    }
  }

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(roomCode);
      setInviteStatus('Room code copied ♡');
      setTimeout(() => setInviteStatus(''), 2200);
    } catch {
      setError('Copy failed. Please copy the code manually.');
    }
  }

  async function invitePartner() {
  if (!roomCode) {
    setError('Create a room first before inviting your partner.');
    return;
  }

  const inviteUrl = new URL(window.location.href);
  inviteUrl.search = '';
  inviteUrl.hash = '';
  inviteUrl.searchParams.set('room', roomCode);

  const link = inviteUrl.toString();

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(link);
    } else {
      const textArea = document.createElement('textarea');
      textArea.value = link;
      textArea.style.position = 'fixed';
      textArea.style.left = '-9999px';
      textArea.style.top = '0';
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();

      const copied = document.execCommand('copy');
      document.body.removeChild(textArea);

      if (!copied) {
        throw new Error('Clipboard copy failed');
      }
    }

    setError('');
    setInviteStatus('Invitation link copied successfully ♡');
  } catch (err) {
    setError('Unable to copy the invitation link. Please copy it manually.');
  }

  setTimeout(() => setInviteStatus(''), 4000);
} 

  function updateTouchPulse(event, pressureOverride) {
    const rawPressure = pressureOverride ?? (typeof event.pressure === 'number' ? event.pressure : 0.5);
    const pressure = Math.max(0, Math.min(1, rawPressure));
    lastPressureRef.current = pressure;
    const bpm = Math.round(60 + pressure * 50);
    setTouchPoint({ x: event.clientX, y: event.clientY });
    setTouchPulseRate(bpm);
    setTouchPulseActive(true);
    clearTimeout(pulseTimerRef.current);
    pulseTimerRef.current = setTimeout(() => setTouchPulseActive(false), 1600);
  }

  function triggerTouchPulse(event) {
    touchStartRef.current = Date.now();
    const nativePressure = event.pressure > 0 ? event.pressure : 0.5;
    updateTouchPulse(event, nativePressure);

    clearInterval(pressureTimerRef.current);
    // On mouse/trackpads without pressure support, holding the pad simulates
    // gradually increasing pressure. Pressure-sensitive screens use real pressure.
    if (event.pointerType === 'mouse' || !event.pressure) {
      pressureTimerRef.current = setInterval(() => {
        const heldFor = Date.now() - (touchStartRef.current || Date.now());
        const simulated = Math.min(1, 0.35 + heldFor / 5000);
        setTouchPulseRate(Math.round(60 + simulated * 50));
      }, 250);
    }
  }

  function moveTouchPulse(event) {
    if (event.buttons === 0 && event.pointerType === 'mouse') return;
    if (event.pressure > 0) updateTouchPulse(event, event.pressure);
  }

  function endTouchPulse() {
    clearInterval(pressureTimerRef.current);
    touchStartRef.current = null;
    setTouchPulseRate(72);
    setTouchPulseActive(false);
  }

  function reset() {
    socketRef.current?.disconnect();
    window.location.reload();
  }

  return (
    <main className="app-shell">
      <div className="ambient-cloud cloud-left" />
      <div className="ambient-cloud cloud-right" />
      <div className="star-field" aria-hidden="true" />

      <header className="topbar">
        <button className="brand" onClick={reset}>
          <span className="brand-heart">♡</span> HeartSync
        </button>

        <span className="top-note">A little world for two</span>
      </header>

      {page === 'landing' && (
        <section className="landing-view">
          <div className="floating-heart fh-one">♡</div>
          <div className="floating-heart fh-two">♡</div>
          <div className="floating-heart fh-three">♡</div>
          <div className="landing-wave" />

          <div className="landing-content">
            <div className="eyebrow">A SPACE JUST FOR YOU TWO</div>

            <h1>
              Two Hearts,
              <br />
              One Connection
            </h1>

            <p>
              Even when you're apart,
              <br />
              feel closer than ever.
            </p>

            <div className="landing-actions">
              <button
                className="primary-btn"
                type="button"
                onClick={() => startRoom('create')}
              >
                ✦ Create Room
              </button>

              <button
                className="secondary-btn"
                type="button"
                onClick={() => startRoom('join')}
              >
                ✧ Join Room
              </button>
            </div>

            <div className="landing-footer">
              Connect <span>·</span> Share <span>·</span> Feel
            </div>
          </div>
        </section>
      )}

      {(page === 'waiting' || page === 'world') && (
        <section className="room-layout touch-heart-area" onPointerDown={triggerTouchPulse} onPointerMove={moveTouchPulse} onPointerUp={endTouchPulse} onPointerCancel={endTouchPulse} onPointerLeave={endTouchPulse}>
          <div className="room-heading">
            <div className="eyebrow">YOUR PRIVATE UNIVERSE</div>

            <h1>{online ? 'You found each other.' : 'Someone is waiting'}</h1>

            <p>
              {online
                ? 'Your little world is connected. Send a feeling.'
                : 'Invite your person into this little world.'}
            </p>
          </div>

          <div className="connection-card">
            <div className="connection-top">
              <div className="person-card">
                <div className="avatar-orb">{avatar}</div>
                <span>{name || 'You'}</span>
                <small className="online-tag">● You</small>
              </div>

              <div className={`connection-line ${online ? 'is-connected' : ''}`}>
                <span>♡</span>
                <div className="pulse-line" />
              </div>

              <div className="person-card">
                <div className={`avatar-orb partner-orb ${online ? 'partner-glow' : ''}`}>
                  {partner?.avatar || '♡'}
                </div>

                <span>{partner?.name || 'Your person'}</span>

                <small className={online ? 'online-tag' : 'offline-tag'}>
                  {online ? '● Connected' : '○ Waiting'}
                </small>
              </div>
            </div>

            <div className="room-code-row">
              <button
                type="button"
                onClick={copyCode}
                aria-label="Copy room code"
                style={{
                  border: 'none',
                  background: 'transparent',
                  color: 'inherit',
                  textAlign: 'left',
                  cursor: 'pointer',
                  padding: 0
                }}
              >
                <small>YOUR ROOM CODE · TAP TO COPY</small>
                <strong style={{
                  display: 'flex',
                  gap: '7px',
                  letterSpacing: '0.18em',
                  marginTop: '8px'
                }}>
                  {roomCode.split('').map((char, index) => (
                    <span key={`${char}-${index}`} style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      minWidth: '27px',
                      padding: '6px 5px',
                      borderRadius: '9px',
                      background: 'rgba(255,255,255,0.08)',
                      border: '1px solid rgba(255,185,229,0.25)',
                      boxShadow: '0 0 12px rgba(224,123,194,0.12)'
                    }}>{char}</span>
                  ))}
                </strong>
              </button>

              <button className="copy-btn" onClick={copyCode}>
                Copy code
              </button>
            </div>

            <a
  href={`${window.location.origin}${window.location.pathname}?room=${roomCode}`}
  target="_blank"
  rel="noopener noreferrer"
  className="primary-btn"
  style={{
    width: '100%',
    marginTop: '18px',
    display: 'block',
    textAlign: 'center',
    textDecoration: 'none'
  }}
>
  ♡ Invite Your Partner
</a>
            {inviteStatus && (
              <div className="error-note" style={{ textAlign: 'center' }}>
                {inviteStatus}
              </div>
            )}

            <div className="room-status">
              {online ? (
                <>
                  <span className="status-dot green" />
                  Both hearts are here
                </>
              ) : (
                <>
                  <span className="status-dot pink" />
                  Waiting for your person to join
                </>
              )}
            </div>
          </div>

          <div className="world-controls">
            <div className="control-heading">
              <h2>Send a feeling</h2>
              <span>Tap to share with them</span>
            </div>

            <div className="emotion-grid">
              {emotions.map(emotion => (
                <button
                  key={emotion.id}
                  className="emotion-button"
                  onClick={() => sendEmotion(emotion.id)}
                  disabled={!online}
                >
                  <span className="emotion-icon">{emotion.icon}</span>
                  <strong>{emotion.title}</strong>
                  <small>{emotion.desc}</small>
                </button>
              ))}
            </div>

            <button
              className="heartbeat-button"
              onClick={shareHeartbeat}
              disabled={!online}
            >
              <span>♡</span> Send a heartbeat
            </button>
          </div>

          <div className="bottom-grid">
            <ChatBox
              socket={socketRef.current}
              code={roomCode}
              name={name || 'You'}
              messages={messages}
              typing={typing}
              onMessage={sendMessage}
            />

            <section className="side-panel">
              <div className="panel-heading">
                Your little moments <span>✦</span>
              </div>

              <div className="history-list">
                {history.length ? (
                  history.map((item, index) => (
                    <div className="history-item" key={`${item.time}-${index}`}>
                      <span>♡</span>
                      <div>
                        {item.line}
                        <small>{item.time}</small>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="empty-history">
                    Your shared moments will live here.
                    <br />
                    Send the first feeling. ✧
                  </div>
                )}
              </div>

              <div className="character-section">
                <div className="panel-heading">
                  Your character <span>✧</span>
                </div>

                <div className="avatar-picker">
                  {avatars.map(item => (
                    <button
                      key={item}
                      className={
                        avatar === item
                          ? 'avatar-choice selected'
                          : 'avatar-choice'
                      }
                      onClick={() => selectAvatar(item)}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>
            </section>
          </div>

          <button className="back-home" onClick={reset}>
            ← Leave this room
          </button>
        </section>
      )}

      {modal && (
        <div className="modal-backdrop" onClick={() => setModal('')}>
          <div className="room-modal" onClick={event => event.stopPropagation()}>
            <button
              className="modal-x"
              type="button"
              onClick={() => {
                setModal('');
                setError('');
              }}
            >
              ×
            </button>

            <div className="modal-icon">♡</div>

            <h2>
              {modal === 'create'
                ? 'Create your little world'
                : 'Join their little world'}
            </h2>

            <p>
              {modal === 'create'
                ? 'Start a private room and invite your person.'
                : 'Enter the room code they shared with you.'}
            </p>

            <form onSubmit={handleSubmit}>
              <label htmlFor="heartsync-name">Your name</label>

              <input
                id="heartsync-name"
                className="modal-input"
                value={name}
                onChange={event => {
                  setName(event.target.value);
                  nameRef.current = event.target.value;
                  setError('');
                }}
                placeholder="What should they call you?"
                maxLength={24}
                autoComplete="name"
              />

              {modal === 'join' && (
                <>
                  <label htmlFor="heartsync-code">Room code</label>

                  <input
                    id="heartsync-code"
                    className="modal-input code-input"
                    value={codeInput}
                    onChange={event => {
                      setCodeInput(event.target.value.toUpperCase());
                      setError('');
                    }}
                    placeholder="e.g. A4F29C"
                    maxLength={6}
                  />
                </>
              )}

              <label>Choose your little avatar</label>

              <div className="modal-avatars">
                {avatars.map(item => (
                  <button
                    key={item}
                    type="button"
                    className={
                      avatar === item
                        ? 'avatar-choice selected'
                        : 'avatar-choice'
                    }
                    onClick={() => selectAvatar(item)}
                  >
                    {item}
                  </button>
                ))}
              </div>

              {error && <div className="error-note">{error}</div>}

              <div
                className="error-note"
                style={{ color: socketConnected ? '#87e9c5' : '#f4a5dc' }}
              >
                {socketConnected
                  ? '● Backend connected'
                  : '○ Connecting to backend…'}
              </div>

              <button
                className="primary-btn modal-submit"
                type="submit"
                disabled={joining}
              >
                {joining
                  ? 'Creating connection…'
                  : modal === 'create'
                    ? 'Create private room ✦'
                    : 'Join room ♡'}
              </button>
            </form>
          </div>
        </div>
      )}

      <TouchHeartPulse point={touchPoint} active={touchPulseActive} bpm={touchPulseRate} />
      <EmotionAnimation
        emotion={animation}
        onDone={() => setAnimation(null)}
      />
      <style>{`
        .touch-heart-area{position:relative;overflow:hidden;touch-action:manipulation}
        .touch-heart-pulse{position:fixed;z-index:1200;pointer-events:none;transform:translate(-50%,-50%) scale(.35);opacity:0;color:#ff91d2;text-shadow:0 0 12px #ff7fc9,0 0 34px #f05eb4;transition:opacity .18s;display:flex;flex-direction:column;align-items:center;gap:2px}
        .touch-heart-icon{font-size:clamp(30px,5vw,52px);line-height:1}
        .touch-heart-rate{font-size:13px;font-weight:700;letter-spacing:.08em;color:#ffe2f4;text-shadow:0 0 8px #ff7fc9;white-space:nowrap}
        .touch-heart-rate small{font-size:10px;opacity:.8}
        .touch-heart-pulse.pulse-active{opacity:1;animation:touchHeartBeat 1.5s ease-out forwards}
        @keyframes touchHeartBeat{0%{transform:translate(-50%,-50%) scale(.25);opacity:0}18%{transform:translate(-50%,-50%) scale(1.35);opacity:1}38%{transform:translate(-50%,-50%) scale(.95)}58%{transform:translate(-50%,-50%) scale(1.2)}100%{transform:translate(-50%,-50%) scale(.2);opacity:0}}
      `}</style>
    </main>
  );
}
