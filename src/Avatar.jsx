import { createPortal } from 'react-dom';
import './avatar-walker.css';

export default function Avatar() {
  return createPortal((
    <div className="ajay-roamer" aria-label="AJAY cartoon character walking around the page">
      <div className="ajay-facing">
        <svg className="ajay-cartoon" viewBox="0 0 150 190" role="img" aria-hidden="true">
          <defs>
            <linearGradient id="hoodie" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#302b3c"/><stop offset="1" stopColor="#111018"/></linearGradient>
            <linearGradient id="shoe" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff"/><stop offset="1" stopColor="#b9a4ff"/></linearGradient>
          </defs>
          <ellipse cx="75" cy="181" rx="43" ry="6" fill="#6f50bd" opacity=".16"/>
          <g className="ajay-back-arm"><path d="M48 83 Q31 91 29 116 L24 139 Q23 147 30 148 Q36 148 39 140 L52 111" fill="#24212d" stroke="#17141f" strokeWidth="7" strokeLinecap="round"/><circle cx="27" cy="146" r="7" fill="#d99f7c"/></g>
          <g className="ajay-leg ajay-leg-left"><path d="M62 132 L58 161 Q56 169 52 174" fill="none" stroke="#17151e" strokeWidth="17" strokeLinecap="round"/><path d="M50 172 Q37 171 34 180 Q34 185 43 185 L67 185 Q72 181 64 176Z" fill="url(#shoe)" stroke="#17151e" strokeWidth="3"/><path d="M40 180 L61 180" stroke="#8a68ec" strokeWidth="3" strokeLinecap="round"/></g>
          <g className="ajay-leg ajay-leg-right"><path d="M88 132 L93 160 Q97 169 101 174" fill="none" stroke="#17151e" strokeWidth="17" strokeLinecap="round"/><path d="M99 172 Q112 171 116 180 Q116 185 107 185 L83 185 Q78 181 86 176Z" fill="url(#shoe)" stroke="#17151e" strokeWidth="3"/><path d="M89 180 L110 180" stroke="#8a68ec" strokeWidth="3" strokeLinecap="round"/></g>
          <path d="M48 77 Q75 63 102 77 L111 133 Q75 146 39 133Z" fill="url(#hoodie)" stroke="#17141f" strokeWidth="3"/>
          <path d="M60 76 Q75 91 90 76" fill="none" stroke="#625b70" strokeWidth="4" strokeLinecap="round"/>
          <path d="M75 96 L75 122" stroke="#8b68f1" strokeWidth="2" opacity=".7"/>
          <text x="75" y="119" textAnchor="middle" fontSize="24" fontWeight="900" fontFamily="Arial,sans-serif" fill="#a88cff">A</text>
          <g className="ajay-front-arm"><path d="M101 83 Q119 91 121 113 L126 137 Q128 146 121 148 Q114 149 111 140 L99 111" fill="#24212d" stroke="#17141f" strokeWidth="7" strokeLinecap="round"/><circle cx="123" cy="146" r="7" fill="#d99f7c"/></g>
          <path d="M52 37 Q52 9 77 9 Q104 10 104 39 L101 64 Q95 82 76 82 Q56 79 51 60Z" fill="#dca681" stroke="#a96f55" strokeWidth="2"/>
          <path d="M48 43 Q40 14 69 5 Q98 -1 109 24 Q114 38 104 47 L99 29 Q86 36 68 27 Q61 40 48 43Z" fill="#17141d"/>
          <path d="M56 45 Q65 38 73 44 M81 44 Q91 38 99 44" fill="none" stroke="#17141d" strokeWidth="3" strokeLinecap="round"/>
          <rect x="55" y="43" width="22" height="12" rx="5" fill="#17141d"/><rect x="79" y="43" width="22" height="12" rx="5" fill="#17141d"/><path d="M77 48 L80 48" stroke="#17141d" strokeWidth="3"/>
          <path d="M70 65 Q77 70 85 64" fill="none" stroke="#8d5147" strokeWidth="2.5" strokeLinecap="round"/>
          <path d="M57 80 Q75 91 94 80" fill="none" stroke="#17141d" strokeWidth="5" strokeLinecap="round"/>
          <path d="M65 82 L75 91 L85 82" fill="none" stroke="#8b68f1" strokeWidth="2"/>
        </svg>
        <span className="ajay-name-tag">AJAY <i>●</i></span>
      </div>
    </div>
  ), document.body);
}
