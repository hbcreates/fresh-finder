import { useState } from "react";

// ── SVG ICONS ──
const Icons = {
  home: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active?"#2d6a4f":"#9ca3af"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9.5L12 3l9 6.5V20a1 1 0 01-1 1H5a1 1 0 01-1-1V9.5z"/>
      <path d="M9 21V12h6v9"/>
    </svg>
  ),
  explore: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active?"#2d6a4f":"#9ca3af"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="7"/>
      <path d="M21 21l-4.35-4.35"/>
    </svg>
  ),
  hauls: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active?"#2d6a4f":"#9ca3af"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="4" width="20" height="16" rx="3"/>
      <path d="M10 9l5 3-5 3V9z" fill={active?"#2d6a4f":"#9ca3af"} stroke="none"/>
    </svg>
  ),
  donate: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active?"#2d6a4f":"#9ca3af"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21C12 21 3 14 3 8a5 5 0 0110 0 5 5 0 0110 0c0 6-9 13-9 13h-2z" strokeLinejoin="round"/>
      <path d="M12 8v5M9.5 10.5h5"/>
    </svg>
  ),
  vendors: (active) => (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active?"#2d6a4f":"#9ca3af"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 9h18M3 9l2-5h14l2 5M3 9v10a1 1 0 001 1h16a1 1 0 001-1V9"/>
      <path d="M9 9v12M15 9v12"/>
      <path d="M3 14h18"/>
    </svg>
  ),
};

const S = `
  @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Lato:wght@300;400;700&display=swap');
  *{box-sizing:border-box;margin:0;padding:0}
  body{font-family:'Lato',sans-serif;background:#f9fbf7;color:#1a2e1a}
  .app{min-height:100vh;display:flex;flex-direction:column;padding-bottom:72px}

  .nav{background:#2d6a4f;padding:0 18px;display:flex;align-items:center;justify-content:space-between;height:52px;position:sticky;top:0;z-index:100;box-shadow:0 2px 12px rgba(45,106,79,0.18)}
  .nav-logo{font-family:'Playfair Display',serif;font-size:1.25rem;color:white;font-weight:700;cursor:pointer;display:flex;align-items:center;gap:5px}
  .nav-logo span{color:#b7e4c7}
  .nav-right{color:rgba(255,255,255,0.5);font-size:0.68rem;font-weight:300}

  .back-bar{background:#f0faf4;border-bottom:1px solid #d8f3dc;padding:0 18px}
  .back-btn{background:none;border:none;color:#2d6a4f;font-family:'Lato',sans-serif;font-size:0.84rem;font-weight:700;cursor:pointer;padding:8px 0;display:flex;align-items:center;gap:5px}

  .bnav{position:fixed;bottom:0;left:0;right:0;background:white;border-top:1px solid #e8eae6;display:flex;justify-content:space-around;align-items:center;padding:8px 0 12px;z-index:200;box-shadow:0 -2px 16px rgba(0,0,0,0.06)}
  .bnb{background:none;border:none;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;padding:2px 12px;min-width:52px}
  .bnb-label{font-family:'Lato',sans-serif;font-size:0.59rem;font-weight:700;text-transform:uppercase;letter-spacing:0.4px;color:#9ca3af;transition:color 0.15s}
  .bnb.active .bnb-label{color:#2d6a4f}

  .hero{background:linear-gradient(160deg,#1b4332 0%,#2d6a4f 55%,#40916c 100%);padding:40px 22px 52px;text-align:center}
  .hero h1{font-family:'Playfair Display',serif;font-size:clamp(1.75rem,4.5vw,2.7rem);color:white;font-weight:700;line-height:1.18;margin-bottom:10px}
  .hero h1 em{color:#b7e4c7;font-style:normal}
  .hero-sub{color:rgba(255,255,255,0.78);font-size:0.95rem;max-width:440px;margin:0 auto 24px;line-height:1.7;font-weight:300}
  .search-wrap{display:flex;max-width:440px;margin:0 auto;background:white;border-radius:50px;overflow:hidden;box-shadow:0 6px 28px rgba(0,0,0,0.18)}
  .search-wrap input{flex:1;border:none;padding:12px 16px;font-family:'Lato',sans-serif;font-size:0.9rem;color:#1a2e1a;outline:none}
  .search-wrap button{background:#52b788;border:none;padding:12px 20px;color:white;font-family:'Lato',sans-serif;font-weight:700;font-size:0.85rem;cursor:pointer;border-radius:0 50px 50px 0;transition:background 0.2s}
  .search-wrap button:hover{background:#2d6a4f}
  .loc-line{margin-top:9px;color:rgba(255,255,255,0.5);font-size:0.78rem;display:flex;align-items:center;justify-content:center;gap:5px}
  .loc-line button{background:none;border:none;color:#b7e4c7;font-size:0.78rem;cursor:pointer;text-decoration:underline;font-family:'Lato',sans-serif}

  .stats{background:white;border-bottom:1px solid #e5e7eb;display:flex;flex-wrap:wrap}
  .stat{padding:13px 20px;text-align:center;border-right:1px solid #e5e7eb;flex:1 1 80px}
  .stat:last-child{border-right:none}
  .stat-n{font-family:'Playfair Display',serif;font-size:1.3rem;font-weight:700;color:#2d6a4f}
  .stat-l{font-size:0.64rem;color:#6b7280;text-transform:uppercase;letter-spacing:0.4px;margin-top:1px}

  .sec{padding:36px 18px;max-width:1100px;margin:0 auto;width:100%}
  .sec-title{font-family:'Playfair Display',serif;font-size:1.55rem;color:#1a2e1a;margin-bottom:3px}
  .sec-sub{color:#6b7280;font-size:0.88rem;margin-bottom:22px;font-weight:300}

  .vgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:14px}
  .vcard{background:white;border-radius:14px;overflow:hidden;box-shadow:0 2px 10px rgba(0,0,0,0.07);cursor:pointer;transition:transform 0.2s,box-shadow 0.2s}
  .vcard:hover{transform:translateY(-3px);box-shadow:0 7px 22px rgba(0,0,0,0.11)}
  .vcard-img{height:115px;display:flex;align-items:center;justify-content:center;font-size:2.6rem}
  .vcard-body{padding:10px 13px 14px}
  .vbadge{display:inline-block;font-size:0.62rem;font-weight:700;text-transform:uppercase;letter-spacing:0.4px;padding:2px 8px;border-radius:20px;margin-bottom:5px}
  .vb-basic{background:#f3f4f6;color:#6b7280}
  .vb-plus{background:#d8f3dc;color:#2d6a4f}
  .vb-premium{background:#2d6a4f;color:white}
  .vcard-name{font-family:'Playfair Display',serif;font-size:0.98rem;font-weight:600;margin-bottom:2px}
  .vcard-loc{color:#6b7280;font-size:0.76rem;margin-bottom:3px}
  .vcard-blurb{font-size:0.79rem;color:#4b5563;line-height:1.5;margin-top:3px}
  .vtags{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px}
  .vtag{background:#f0faf4;color:#2d6a4f;font-size:0.66rem;padding:2px 7px;border-radius:20px;border:1px solid #b7e4c7}

  /* VENDOR PAGE */
  .vendor-header{position:relative;background:linear-gradient(160deg,#1b4332,#2d6a4f);height:180px;display:flex;align-items:flex-end;overflow:hidden}
  .vendor-header-bg{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:5.5rem;opacity:0.2}
  .vendor-header-content{position:relative;z-index:1;padding:0 18px 16px;width:100%}
  .vendor-header-name{font-family:'Playfair Display',serif;font-size:1.5rem;color:white;font-weight:700;text-shadow:0 2px 8px rgba(0,0,0,0.35)}
  .vendor-header-loc{color:rgba(255,255,255,0.7);font-size:0.8rem;margin-top:2px}
  .vendor-meta{background:white;padding:14px 18px;border-bottom:1px solid #e5e7eb;display:flex;justify-content:space-between;align-items:flex-start;flex-wrap:wrap;gap:10px}
  .vendor-contact-item{font-size:0.81rem;color:#4b5563;display:flex;align-items:center;gap:5px;margin-top:3px}
  .vendor-actions{display:flex;gap:7px;flex-shrink:0}
  .btn-primary{background:#2d6a4f;color:white;border:none;padding:8px 16px;border-radius:50px;font-family:'Lato',sans-serif;font-weight:700;font-size:0.8rem;cursor:pointer}
  .btn-outline{background:white;border:2px solid #2d6a4f;color:#2d6a4f;padding:6px 14px;border-radius:50px;font-family:'Lato',sans-serif;font-weight:700;font-size:0.8rem;cursor:pointer}
  .vendor-tabs{background:white;border-bottom:2px solid #e5e7eb;display:flex;overflow-x:auto;padding:0 18px}
  .vtab{background:none;border:none;border-bottom:3px solid transparent;padding:11px 14px;font-family:'Lato',sans-serif;font-size:0.8rem;font-weight:700;color:#6b7280;cursor:pointer;white-space:nowrap;margin-bottom:-2px;transition:all 0.15s}
  .vtab.active{color:#2d6a4f;border-bottom-color:#2d6a4f}

  .post-card{background:white;border-radius:13px;padding:15px;box-shadow:0 2px 10px rgba(0,0,0,0.06);margin-bottom:12px}
  .post-header{display:flex;align-items:center;gap:9px;margin-bottom:9px}
  .post-avatar{width:38px;height:38px;border-radius:50%;background:#d8f3dc;display:flex;align-items:center;justify-content:center;font-size:1.1rem;flex-shrink:0}
  .post-name{font-weight:700;font-size:0.86rem;color:#1a2e1a}
  .post-time{font-size:0.7rem;color:#9ca3af}
  .post-text{font-size:0.88rem;line-height:1.6;color:#374151;margin-bottom:9px}
  .post-img{width:100%;border-radius:10px;height:170px;display:flex;align-items:center;justify-content:center;font-size:3.2rem;margin-bottom:9px}
  .post-actions{display:flex;gap:14px;padding-top:8px;border-top:1px solid #f3f4f6}
  .post-action{background:none;border:none;color:#6b7280;font-family:'Lato',sans-serif;font-size:0.76rem;font-weight:700;cursor:pointer;display:flex;align-items:center;gap:3px}

  .photo-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:3px}
  .photo-tile{aspect-ratio:1;border-radius:7px;display:flex;align-items:center;justify-content:center;font-size:2.3rem;cursor:pointer}

  .hauls-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(138px,1fr));gap:10px}
  .haul-card{border-radius:13px;overflow:hidden;aspect-ratio:9/14;position:relative;cursor:pointer;transition:transform 0.2s}
  .haul-card:hover{transform:scale(1.03)}
  .haul-bg{width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:2.8rem}
  .haul-overlay{position:absolute;bottom:0;left:0;right:0;background:linear-gradient(transparent,rgba(0,0,0,0.75));padding:16px 10px 9px}
  .haul-title{color:white;font-size:0.78rem;font-weight:700;margin-bottom:1px}
  .haul-user{color:rgba(255,255,255,0.62);font-size:0.66rem}
  .haul-vtag{position:absolute;top:7px;left:7px;background:rgba(45,106,79,0.85);color:white;font-size:0.6rem;font-weight:700;padding:2px 7px;border-radius:20px}
  .haul-upload{background:#f0faf4;border:2px dashed #52b788;border-radius:13px;aspect-ratio:9/14;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;gap:5px;transition:background 0.2s}
  .haul-upload:hover{background:#d8f3dc}
  .haul-upload-icon{font-size:1.7rem}
  .haul-upload p{color:#2d6a4f;font-size:0.72rem;font-weight:700;text-align:center;padding:0 8px}

  .review-card{background:white;border-radius:13px;padding:14px;box-shadow:0 2px 10px rgba(0,0,0,0.06);margin-bottom:11px}
  .review-header{display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:6px}
  .review-name{font-weight:700;font-size:0.86rem}
  .review-date{font-size:0.7rem;color:#9ca3af}
  .stars{color:#f59e0b;font-size:0.88rem;margin-bottom:5px}
  .review-text{font-size:0.84rem;color:#4b5563;line-height:1.6}
  .verified-badge{display:inline-flex;align-items:center;gap:3px;background:#d8f3dc;color:#2d6a4f;font-size:0.6rem;font-weight:700;padding:2px 7px;border-radius:20px;margin-top:5px}

  .donate-hero{background:linear-gradient(135deg,#1b4332,#2d6a4f);border-radius:18px;padding:36px 26px;color:white}
  .donate-title{font-family:'Playfair Display',serif;font-size:1.6rem;margin-bottom:9px;line-height:1.2}
  .donate-title em{color:#b7e4c7;font-style:normal}
  .donate-text{color:rgba(255,255,255,0.82);line-height:1.7;font-weight:300;margin-bottom:16px;font-size:0.92rem}
  .donate-fund{background:rgba(255,255,255,0.12);border-radius:12px;padding:16px;margin-top:18px;border:1px solid rgba(255,255,255,0.2)}
  .donate-fund-title{color:white;font-weight:700;font-size:0.88rem;margin-bottom:5px}
  .donate-fund-text{color:rgba(255,255,255,0.75);font-size:0.8rem;line-height:1.6;margin-bottom:10px}
  .donate-btn{background:#52b788;color:white;border:none;padding:9px 20px;border-radius:50px;font-family:'Lato',sans-serif;font-weight:700;font-size:0.82rem;cursor:pointer}
  .impact-row{display:flex;gap:20px;flex-wrap:wrap;margin-top:18px}
  .impact-item{text-align:center}
  .impact-n{font-family:'Playfair Display',serif;font-size:1.9rem;color:#b7e4c7;font-weight:700}
  .impact-l{color:rgba(255,255,255,0.65);font-size:0.7rem;margin-top:1px}

  .how-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px;margin-top:20px}
  .how-card{background:white;border-radius:13px;padding:20px 16px;box-shadow:0 2px 10px rgba(0,0,0,0.06)}
  .how-icon{font-size:1.7rem;margin-bottom:8px}
  .how-title{font-family:'Playfair Display',serif;font-size:0.95rem;margin-bottom:4px}
  .how-text{color:#6b7280;font-size:0.81rem;line-height:1.6}

  .tiers-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:13px}
  .tier-card{background:white;border-radius:16px;padding:22px 18px;box-shadow:0 2px 10px rgba(0,0,0,0.07);position:relative;border:2px solid transparent;transition:transform 0.2s}
  .tier-card:hover{transform:translateY(-3px)}
  .tier-card.featured{border-color:#2d6a4f}
  .tier-pop{position:absolute;top:-10px;left:50%;transform:translateX(-50%);background:#2d6a4f;color:white;font-size:0.6rem;font-weight:700;text-transform:uppercase;letter-spacing:0.8px;padding:3px 11px;border-radius:20px}
  .tier-icon{font-size:1.7rem;margin-bottom:8px}
  .tier-name{font-family:'Playfair Display',serif;font-size:1.15rem;font-weight:700;margin-bottom:2px}
  .tier-price{font-size:1.6rem;font-weight:700;color:#2d6a4f;margin-bottom:3px}
  .tier-price span{font-size:0.78rem;color:#6b7280;font-weight:400}
  .tier-desc{color:#6b7280;font-size:0.78rem;margin-bottom:14px;line-height:1.5}
  .tier-features{list-style:none;display:flex;flex-direction:column;gap:6px;margin-bottom:18px}
  .tier-feature{display:flex;gap:6px;align-items:flex-start;font-size:0.8rem;color:#374151}
  .tier-feature::before{content:'✓';color:#52b788;font-weight:700;flex-shrink:0}
  .tier-btn{width:100%;padding:9px;border-radius:9px;border:none;font-family:'Lato',sans-serif;font-weight:700;font-size:0.86rem;cursor:pointer;transition:all 0.2s}
  .tb-outline{background:white;border:2px solid #2d6a4f;color:#2d6a4f}
  .tb-fill{background:#2d6a4f;color:white}

  .accepts-box{background:#f0faf4;border:1px solid #b7e4c7;border-radius:13px;padding:18px;margin-bottom:22px}
  .accepts-title{font-weight:700;font-size:0.88rem;color:#1a2e1a;margin-bottom:10px}
  .accepts-grid{display:flex;flex-wrap:wrap;gap:8px}
  .accepts-item{background:white;border:1px solid #b7e4c7;border-radius:8px;padding:6px 12px;font-size:0.8rem;color:#2d6a4f;font-weight:700;display:flex;align-items:center;gap:5px}

  .app-form{background:white;border-radius:15px;padding:22px 18px;box-shadow:0 2px 10px rgba(0,0,0,0.07);margin-top:24px}
  .app-form h3{font-family:'Playfair Display',serif;font-size:1.15rem;margin-bottom:5px}
  .app-form p{color:#6b7280;font-size:0.83rem;margin-bottom:18px;line-height:1.6}
  .form-group{margin-bottom:12px}
  .form-label{display:block;font-size:0.76rem;font-weight:700;color:#374151;margin-bottom:4px;text-transform:uppercase;letter-spacing:0.3px}
  .form-input{width:100%;border:1.5px solid #e5e7eb;border-radius:8px;padding:9px 11px;font-family:'Lato',sans-serif;font-size:0.86rem;color:#1a2e1a;outline:none;transition:border 0.2s}
  .form-input:focus{border-color:#52b788}
  .form-select{width:100%;border:1.5px solid #e5e7eb;border-radius:8px;padding:9px 11px;font-family:'Lato',sans-serif;font-size:0.86rem;color:#1a2e1a;outline:none;background:white}
  .form-submit{width:100%;padding:11px;background:#2d6a4f;color:white;border:none;border-radius:9px;font-family:'Lato',sans-serif;font-weight:700;font-size:0.9rem;cursor:pointer;margin-top:4px}

  .community-teaser{background:linear-gradient(135deg,#1b4332,#2d6a4f);border-radius:18px;padding:36px 26px;text-align:center;color:white;margin-top:26px}
  .community-teaser h2{font-family:'Playfair Display',serif;font-size:1.6rem;margin-bottom:10px}
  .community-teaser p{color:rgba(255,255,255,0.8);line-height:1.7;font-size:0.9rem;max-width:440px;margin:0 auto 16px}
  .community-soul{color:#b7e4c7;font-style:italic;font-size:0.88rem;margin-bottom:16px;display:block}
  .coming-badge{display:inline-block;background:rgba(255,255,255,0.15);border:1px solid rgba(255,255,255,0.3);color:white;font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:1px;padding:5px 16px;border-radius:20px}
  .comm-feats{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:10px;margin-top:20px}
  .comm-feat{background:rgba(255,255,255,0.1);border-radius:11px;padding:14px;text-align:left}
  .comm-feat-icon{font-size:1.4rem;margin-bottom:6px}
  .comm-feat-title{color:white;font-weight:700;font-size:0.82rem;margin-bottom:2px}
  .comm-feat-text{color:rgba(255,255,255,0.68);font-size:0.76rem;line-height:1.5}

  .free-badge{background:#f0faf4;border:1px solid #b7e4c7;border-radius:10px;padding:11px 15px;text-align:center;margin-bottom:20px;color:#2d6a4f;font-size:0.83rem;font-weight:700}
  .msg-bubble{background:#f0faf4;border-radius:13px;padding:14px;border:1px solid #b7e4c7}
  .msg-bubble p{color:#2d6a4f;font-size:0.85rem;line-height:1.6;margin-bottom:10px}
  .msg-row{display:flex;gap:7px}
  .msg-input{flex:1;border:1.5px solid #e5e7eb;border-radius:50px;padding:8px 13px;font-family:'Lato',sans-serif;font-size:0.83rem;outline:none}
  .msg-input:focus{border-color:#52b788}
  .msg-send{background:#2d6a4f;color:white;border:none;border-radius:50px;padding:8px 16px;font-family:'Lato',sans-serif;font-weight:700;font-size:0.8rem;cursor:pointer}

  .mission-strip{background:#f0faf4;border-top:1px solid #d8f3dc;border-bottom:1px solid #d8f3dc;padding:10px 18px;text-align:center;font-size:0.8rem;color:#2d6a4f;font-style:italic}

  .cta-btn{background:#2d6a4f;color:white;border:none;padding:10px 24px;border-radius:50px;font-family:'Lato',sans-serif;font-weight:700;font-size:0.86rem;cursor:pointer}
  .cta-green{background:#52b788;color:white;border:none;padding:10px 22px;border-radius:50px;font-family:'Lato',sans-serif;font-weight:700;font-size:0.86rem;cursor:pointer}
  .footer{background:#1b4332;color:rgba(255,255,255,0.55);text-align:center;padding:22px;font-size:0.76rem;margin-top:auto}
  .footer-logo{font-family:'Playfair Display',serif;color:white;font-size:1.05rem;margin-bottom:4px}

  @media(max-width:680px){
    .tiers-grid{grid-template-columns:1fr}
    .stat{border-right:none;border-bottom:1px solid #e5e7eb}
  }
`;

const vendors = [
  { id:1, emoji:"🌽", bg:"#fff8e7", name:"Sunshine Acres", location:"Millbrook, OH", tier:"premium", tags:["Sweet Corn","Tomatoes","Squash","Peppers"], blurb:"Three generations of family farming. We grow what we love to eat — come visit us at the end of Miller Road every Saturday.", phone:"(740) 555-0182", email:"hello@sunshineacres.farm", hours:"Sat 7am–2pm · Sun 9am–1pm" },
  { id:2, emoji:"🍓", bg:"#fff0f3", name:"Berry Hollow Farm", location:"Cedar Falls, IA", tier:"plus", tags:["Strawberries","Blueberries","Jams"], blurb:"U-pick weekends all summer long!" },
  { id:3, emoji:"🥚", bg:"#f0faf4", name:"Happy Hen Homestead", location:"Hartwell, GA", tier:"basic", tags:["Eggs"], phone:"(706) 555-0234" },
  { id:4, emoji:"🍯", bg:"#fffbeb", name:"Clover Creek Honey", location:"Blue Ridge, TN", tier:"plus", tags:["Raw Honey","Beeswax","Pollen"], blurb:"Pure wildflower honey from our 40-acre meadow." },
  { id:5, emoji:"🌿", bg:"#f0fff4", name:"Root & Stem Gardens", location:"Cooperstown, NY", tier:"premium", tags:["Lettuce","Herbs","Seedlings","Microgreens"], blurb:"Hydroponic greens and heirloom seedlings harvested fresh morning of market day." },
  { id:6, emoji:"🌻", bg:"#fffde7", name:"Prairie Wind Farm", location:"Bozeman, MT", tier:"basic", tags:["Vegetables","Eggs","Honey"] },
];

const posts = [
  { id:1, text:"Fresh eggs today — $4/dozen. Come early, they go fast! 🥚", time:"2 hours ago", hasImg:false, likes:14, comments:3 },
  { id:2, text:"Blue corn coming THIS Friday! First time this season, so excited to share these with y'all. 🌽 Limited supply — message me to reserve yours.", time:"Yesterday", hasImg:true, imgEmoji:"🌽", imgBg:"linear-gradient(135deg,#2d4a1e,#52b788)", likes:38, comments:11 },
  { id:3, text:"Closed this Saturday — family wedding! We'll see you next week. Thank you all for your support. 🙏", time:"3 days ago", hasImg:false, likes:22, comments:7 },
];

const photos = [
  {emoji:"🌽",bg:"#fff8e7"},{emoji:"🍅",bg:"#fff0f0"},{emoji:"🌿",bg:"#f0faf4"},
  {emoji:"🥕",bg:"#fff3e0"},{emoji:"🫑",bg:"#f0fff0"},{emoji:"🧅",bg:"#fffde7"},
  {emoji:"🌻",bg:"#fffbeb"},{emoji:"🥦",bg:"#f0faf0"},{emoji:"🌱",bg:"#f0fff4"},
];

const hauls = [
  { id:1, emoji:"🌽", bg:"linear-gradient(135deg,#2d4a1e,#52b788)", title:"Summer Haul!", user:"@farmfresh_mama", vendor:"Sunshine Acres" },
  { id:2, emoji:"🍓", bg:"linear-gradient(135deg,#6b1a2a,#c0392b)", title:"Berry Season!", user:"@homestead_life", vendor:"Berry Hollow" },
  { id:3, emoji:"🥕", bg:"linear-gradient(135deg,#7a4419,#e67e22)", title:"Root Veggie Haul", user:"@garden2table", vendor:"Root & Stem" },
  { id:4, emoji:"🍯", bg:"linear-gradient(135deg,#6b4c2a,#f39c12)", title:"Honey & More", user:"@local_eats", vendor:"Clover Creek" },
  { id:5, emoji:"🥚", bg:"linear-gradient(135deg,#1b4332,#52b788)", title:"Fresh Dozen!", user:"@morningpicker", vendor:"Happy Hen" },
  { id:6, emoji:"🌱", bg:"linear-gradient(135deg,#1a3a2a,#40916c)", title:"Seedling Haul", user:"@salad_days", vendor:"Root & Stem" },
];

const reviews = [
  { id:1, name:"Sarah M.", stars:5, text:"Best corn I've ever had. My kids asked to go back the very next week. Sweetest family too!", date:"April 2026" },
  { id:2, name:"Tom & Linda W.", stars:5, text:"We've been coming every Saturday for two years. Never once been disappointed. True farm quality.", date:"March 2026" },
  { id:3, name:"Jessica R.", stars:4, text:"Amazing tomatoes and squash. Arrived late one Saturday and they were already sold out — go early!", date:"March 2026" },
];

const navItems = [
  {id:"home", label:"Home"},
  {id:"explore", label:"Explore"},
  {id:"hauls", label:"Hauls"},
  {id:"donate", label:"Donate"},
  {id:"vendors", label:"Vendors"},
];

const accepts = [
  {icon:"🥬", label:"Vegetables"},
  {icon:"🍓", label:"Fruit"},
  {icon:"🥚", label:"Eggs"},
  {icon:"🍯", label:"Honey & Bee Products"},
  {icon:"🌱", label:"Plants & Seedlings"},
  {icon:"🌿", label:"Fresh & Dried Herbs"},
];

export default function FreshFinder() {
  const [page, setPage] = useState("home");
  const [prevPage, setPrevPage] = useState(null);
  const [search, setSearch] = useState("");
  const [vendorPage, setVendorPage] = useState(null);
  const [vendorTab, setVendorTab] = useState("posts");
  const [showMsg, setShowMsg] = useState(false);

  const goTo = (p) => {
    setPrevPage(page);
    setVendorPage(null);
    setPage(p);
    window.scrollTo(0,0);
  };

  const openVendor = (v) => {
    setPrevPage(page);
    setVendorPage(v);
    setVendorTab("posts");
    setShowMsg(false);
    setPage("vendor");
    window.scrollTo(0,0);
  };

  const goBack = () => {
    setPage(prevPage||"home");
    setPrevPage(null);
    setVendorPage(null);
    window.scrollTo(0,0);
  };

  const filtered = vendors.filter(v =>
    search===""||
    v.name.toLowerCase().includes(search.toLowerCase())||
    v.tags.some(t=>t.toLowerCase().includes(search.toLowerCase()))||
    v.location.toLowerCase().includes(search.toLowerCase())
  );

  const activeNav = page==="vendor" ? "explore" : page;

  return (
    <>
      <style>{S}</style>
      <div className="app">

        {/* TOP NAV */}
        <nav className="nav">
          <div className="nav-logo" onClick={()=>goTo("home")}>🌱 Fresh<span>Finder</span></div>
          <div className="nav-right">Free for shoppers · Always</div>
        </nav>

        {/* MISSION STRIP — homepage only */}
        {page==="home" && (
          <div className="mission-strip">
            If it grew from the ground, came from a hen, or was made by bees — it belongs here.
          </div>
        )}

        {/* BACK */}
        {page!=="home" && (
          <div className="back-bar">
            <button className="back-btn" onClick={goBack}>← Back</button>
          </div>
        )}

        {/* ══ HOME ══ */}
        {page==="home" && <>
          <div className="hero">
            <h1>Find the farm <em>behind</em><br/>your food.</h1>
            <p className="hero-sub">Connect with local farmers, roadside stands, and homesteaders right in your community — wherever you are.</p>
            <div className="search-wrap">
              <input placeholder="Search city, zip, or product..." value={search} onChange={e=>{setSearch(e.target.value);goTo("explore")}}/>
              <button onClick={()=>goTo("explore")}>Search</button>
            </div>
            <div className="loc-line">📍 Near Columbus, OH · <button>Use my location</button></div>
          </div>

          <div className="stats">
            {[["1,240+","Vendors"],["48","States"],["6,800+","Shoppers"],["12,400 lbs","Donated"]].map(([n,l])=>(
              <div className="stat" key={l}><div className="stat-n">{n}</div><div className="stat-l">{l}</div></div>
            ))}
          </div>

          <div className="sec">
            <div className="sec-title">Vendors near you</div>
            <div className="sec-sub">Fresh, local, and just down the road.</div>
            <div className="vgrid">
              {vendors.slice(0,3).map(v=><VCard key={v.id} v={v} onClick={()=>openVendor(v)}/>)}
            </div>
            <div style={{textAlign:"center",marginTop:18}}>
              <button className="cta-btn" onClick={()=>goTo("explore")}>Explore All Vendors →</button>
            </div>
          </div>

          <div className="sec" style={{paddingTop:0}}>
            <div className="sec-title">Fresh Hauls 🎬</div>
            <div className="sec-sub">See what your neighbors are bringing home.</div>
            <div className="hauls-grid">
              {hauls.slice(0,4).map(h=><HaulCard key={h.id} h={h}/>)}
              <div className="haul-upload" onClick={()=>goTo("hauls")}>
                <span className="haul-upload-icon">📱</span><p>Share your haul!</p>
              </div>
            </div>
          </div>

          <div className="sec" style={{paddingTop:0}}>
            <div className="donate-hero">
              <div className="donate-title">Fresh Finder<br/>has a <em>heart.</em></div>
              <p className="donate-text">We've chosen foster families as our mission. Every child deserves the same farm-fresh goodness. Donate Fresh gets it to them — through local farms, community generosity, and vendors who care.</p>
              <button className="cta-green" onClick={()=>goTo("donate")}>Learn About Donate Fresh →</button>
              <div className="impact-row">
                {[["12,400 lbs","Food Donated"],["84","Families Served"],["$4,200","Vouchers Redeemed"]].map(([n,l])=>(
                  <div className="impact-item" key={l}><div className="impact-n">{n}</div><div className="impact-l">{l}</div></div>
                ))}
              </div>
            </div>
          </div>
        </>}

        {/* ══ EXPLORE ══ */}
        {page==="explore" && <div className="sec">
          <div className="sec-title">Explore Vendors</div>
          <div className="sec-sub">Search by city, zip, or product.</div>
          <div className="search-wrap" style={{maxWidth:"100%",boxShadow:"0 2px 12px rgba(0,0,0,0.1)",marginBottom:14}}>
            <input placeholder="Try 'honey', 'Columbus OH', or '43215'..." value={search} onChange={e=>setSearch(e.target.value)} style={{padding:"11px 15px"}}/>
            <button style={{borderRadius:"0 50px 50px 0"}}>Search</button>
          </div>
          <div style={{color:"#6b7280",fontSize:"0.8rem",marginBottom:13}}>📍 Near Columbus, OH · {filtered.length} vendors found</div>
          <div className="vgrid">
            {filtered.map(v=><VCard key={v.id} v={v} onClick={()=>openVendor(v)}/>)}
          </div>
          {filtered.length===0&&<div style={{textAlign:"center",padding:"50px 20px",color:"#6b7280"}}><div style={{fontSize:"2.8rem",marginBottom:10}}>🌱</div><p>No vendors found. Try a different search!</p></div>}
        </div>}

        {/* ══ VENDOR FULL PAGE ══ */}
        {page==="vendor" && vendorPage && <>
          <div className="vendor-header">
            <div className="vendor-header-bg">{vendorPage.emoji}</div>
            <div className="vendor-header-content">
              <div className="vendor-header-name">{vendorPage.name}</div>
              <div className="vendor-header-loc">📍 {vendorPage.location}</div>
            </div>
          </div>

          <div className="vendor-meta">
            <div style={{flex:1}}>
              <span className={`vbadge vb-${vendorPage.tier}`} style={{fontSize:"0.7rem",padding:"3px 10px"}}>
                {vendorPage.tier==="premium"?"⭐ Premium":vendorPage.tier==="plus"?"Plus":"Basic"}
              </span>
              {vendorPage.blurb&&<p style={{fontSize:"0.83rem",color:"#4b5563",marginTop:5,maxWidth:340,lineHeight:1.5}}>{vendorPage.blurb}</p>}
              <div style={{marginTop:8}}>
                {vendorPage.phone&&<div className="vendor-contact-item">📞 {vendorPage.phone}</div>}
                {vendorPage.email&&<div className="vendor-contact-item">✉️ {vendorPage.email}</div>}
                {vendorPage.hours&&<div className="vendor-contact-item">🕐 {vendorPage.hours}</div>}
              </div>
            </div>
            <div className="vendor-actions">
              <button className="btn-primary" onClick={()=>alert("Opening Maps — directions to "+vendorPage.name+"!")}>📍 Directions</button>
              {vendorPage.tier==="premium"&&<button className="btn-outline" onClick={()=>setShowMsg(!showMsg)}>💬 Message</button>}
            </div>
          </div>

          {showMsg&&vendorPage.tier==="premium"&&(
            <div style={{padding:"0 18px 12px",background:"white",borderBottom:"1px solid #e5e7eb"}}>
              <div className="msg-bubble">
                <p>Send a message to <strong>{vendorPage.name}</strong>. They'll get a notification right away! 🌱</p>
                <div className="msg-row">
                  <input className="msg-input" placeholder="Ask about availability, hours, or products..."/>
                  <button className="msg-send">Send</button>
                </div>
              </div>
            </div>
          )}

          <div style={{padding:"9px 18px",background:"white",borderBottom:"1px solid #e5e7eb"}}>
            <div className="vtags">
              {vendorPage.tags.map(t=><span key={t} className="vtag">{t}</span>)}
            </div>
          </div>

          {vendorPage.tier==="premium"&&(
            <div className="vendor-tabs">
              {["posts","photos","hauls","reviews"].map(t=>(
                <button key={t} className={`vtab ${vendorTab===t?"active":""}`} onClick={()=>setVendorTab(t)}>
                  {t==="posts"?"Posts":t==="photos"?"Photos":t==="hauls"?"Hauls":"Reviews"}
                </button>
              ))}
            </div>
          )}

          <div className="sec" style={{paddingTop:18}}>
            {vendorPage.tier==="premium"&&vendorTab==="posts"&&<>
              {posts.map(p=>(
                <div key={p.id} className="post-card">
                  <div className="post-header">
                    <div className="post-avatar">{vendorPage.emoji}</div>
                    <div><div className="post-name">{vendorPage.name}</div><div className="post-time">{p.time}</div></div>
                  </div>
                  <div className="post-text">{p.text}</div>
                  {p.hasImg&&<div className="post-img" style={{background:p.imgBg}}>{p.imgEmoji}</div>}
                  <div className="post-actions">
                    <button className="post-action">👍 {p.likes}</button>
                    <button className="post-action">💬 {p.comments}</button>
                    <button className="post-action">↗️ Share</button>
                  </div>
                </div>
              ))}
            </>}

            {vendorPage.tier==="premium"&&vendorTab==="photos"&&<>
              <p style={{color:"#6b7280",fontSize:"0.83rem",marginBottom:12}}>Photos shared by {vendorPage.name}</p>
              <div className="photo-grid">
                {photos.map((p,i)=><div key={i} className="photo-tile" style={{background:p.bg}}>{p.emoji}</div>)}
              </div>
            </>}

            {vendorPage.tier==="premium"&&vendorTab==="hauls"&&<>
              <p style={{color:"#6b7280",fontSize:"0.83rem",marginBottom:12}}>Community hauls tagged to {vendorPage.name}</p>
              <div className="hauls-grid">
                {hauls.filter(h=>h.vendor==="Sunshine Acres"||h.vendor===vendorPage.name).map(h=>(
                  <div key={h.id} className="haul-card">
                    <div className="haul-bg" style={{background:h.bg}}>{h.emoji}</div>
                    <div className="haul-overlay"><div className="haul-title">{h.title}</div><div className="haul-user">{h.user}</div></div>
                  </div>
                ))}
                <div className="haul-upload"><span className="haul-upload-icon">📹</span><p>Tag this vendor in your haul</p></div>
              </div>
            </>}

            {vendorPage.tier==="premium"&&vendorTab==="reviews"&&<>
              <div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}>
                <div style={{fontFamily:"Playfair Display,serif",fontSize:"2rem",color:"#2d6a4f",fontWeight:700}}>4.8</div>
                <div><div style={{color:"#f59e0b",fontSize:"1rem"}}>★★★★★</div><div style={{color:"#6b7280",fontSize:"0.76rem"}}>{reviews.length} verified reviews</div></div>
              </div>
              {reviews.map(r=>(
                <div key={r.id} className="review-card">
                  <div className="review-header"><div className="review-name">{r.name}</div><div className="review-date">{r.date}</div></div>
                  <div className="stars">{"★".repeat(r.stars)}{"☆".repeat(5-r.stars)}</div>
                  <div className="review-text">{r.text}</div>
                  <div className="verified-badge">✓ Verified Buyer</div>
                </div>
              ))}
              <div style={{background:"#f9fbf7",borderRadius:11,padding:"14px",border:"1px solid #e5e7eb",textAlign:"center",marginTop:6}}>
                <p style={{color:"#6b7280",fontSize:"0.8rem"}}>Only verified buyers can leave reviews. Purchase from this vendor to share your experience.</p>
              </div>
            </>}

            {vendorPage.tier!=="premium"&&(
              <div style={{background:"#f0faf4",borderRadius:13,padding:"18px",border:"1px solid #b7e4c7",textAlign:"center"}}>
                <div style={{fontSize:"1.7rem",marginBottom:7}}>🌱</div>
                <div style={{fontFamily:"Playfair Display,serif",fontSize:"1rem",marginBottom:5}}>{vendorPage.tier==="plus"?"Plus Member":"Basic Listing"}</div>
                <p style={{color:"#6b7280",fontSize:"0.83rem",lineHeight:1.6}}>
                  {vendorPage.tier==="plus"
                    ?"This vendor is growing! A full farm page with posts, photos, hauls and reviews is available with Premium membership."
                    :"This is a community listing. Contact the vendor directly using the information above."}
                </p>
              </div>
            )}
          </div>
        </>}

        {/* ══ HAULS ══ */}
        {page==="hauls"&&<div className="sec">
          <div className="sec-title">Fresh Hauls</div>
          <div className="sec-sub">Show off what you found at your local farm or market.</div>
          <div className="hauls-grid">
            {hauls.map(h=>(
              <div key={h.id} className="haul-card">
                <div className="haul-bg" style={{background:h.bg}}>{h.emoji}</div>
                <div className="haul-vtag">{h.vendor}</div>
                <div className="haul-overlay"><div className="haul-title">{h.title}</div><div className="haul-user">{h.user}</div></div>
              </div>
            ))}
            <div className="haul-upload"><span className="haul-upload-icon">📹</span><p>Share a video haul</p></div>
            <div className="haul-upload"><span className="haul-upload-icon">📸</span><p>Share a photo haul</p></div>
          </div>
          <div style={{background:"#f0faf4",borderRadius:13,padding:"18px 16px",marginTop:20,border:"1px solid #b7e4c7"}}>
            <div style={{fontFamily:"Playfair Display,serif",fontSize:"1rem",marginBottom:5}}>What's a Fresh Haul?</div>
            <p style={{color:"#4b5563",lineHeight:1.7,fontSize:"0.84rem"}}>A short video or photo of what you picked up from a local vendor. Tag the farm and help your neighbors discover them. Real people, real food, real connection. 🌿</p>
          </div>
        </div>}

        {/* ══ DONATE FRESH ══ */}
        {page==="donate"&&<div className="sec">
          <div className="donate-hero" style={{marginBottom:0}}>
            <div style={{fontSize:"1.9rem",marginBottom:9}}>🌾</div>
            <div className="donate-title">Donate Fresh</div>
            <p className="donate-text">Fresh Finder has a heart. We've chosen foster families as our mission — because every child deserves farm-fresh food on their table. Donate Fresh connects surplus produce from local farms directly to foster families in the community.</p>
            <div className="donate-fund">
              <div className="donate-fund-title">Keep the Fund Growing 💛</div>
              <div className="donate-fund-text">The Donate Fresh fund is powered by community generosity — shoppers, vendors, and neighbors who believe in the mission. Every dollar sends fresh food to a foster family. We're also actively pursuing USDA grants and local food bank partnerships to keep it sustainable.</div>
              <button className="donate-btn">Donate to the Fund →</button>
            </div>
            <div className="impact-row">
              {[["12,400 lbs","Food Donated"],["84","Families Served"],["$4,200","Vouchers Redeemed"],["32","Farms Participating"]].map(([n,l])=>(
                <div className="impact-item" key={l}><div className="impact-n">{n}</div><div className="impact-l">{l}</div></div>
              ))}
            </div>
          </div>
          <div className="how-grid">
            {[
              {icon:"🧑‍🌾",title:"For Farmers",text:"Donate surplus produce at the end of market day instead of letting it go to waste. We handle the coordination."},
              {icon:"👨‍👩‍👧",title:"For Foster Families",text:"Receive vouchers redeemable at participating local vendors for fresh produce, eggs, honey, and more."},
              {icon:"🏪",title:"For Vendors",text:"Opt in to accept vouchers. Help feed kids in your community while connecting with new customers."},
              {icon:"💛",title:"For Everyone",text:"Donate to the fund directly. Every dollar keeps fresh food moving from farms to families."},
            ].map(({icon,title,text})=>(
              <div key={title} className="how-card">
                <div className="how-icon">{icon}</div>
                <div className="how-title">{title}</div>
                <p className="how-text">{text}</p>
              </div>
            ))}
          </div>
        </div>}

        {/* ══ VENDORS ══ */}
        {page==="vendors"&&<div className="sec">
          <div style={{textAlign:"center",marginBottom:24}}>
            <div className="sec-title">List Your Farm or Stand</div>
            <p style={{color:"#6b7280",maxWidth:460,margin:"7px auto 0",lineHeight:1.7,fontSize:"0.88rem"}}>Every farmer, every roadside stand, every homesteader — you belong here. Start free, grow at your own pace. No competition. No exclusivity. Just community.</p>
          </div>

          <div className="accepts-box">
            <div className="accepts-title">What we accept on Fresh Finder:</div>
            <div className="accepts-grid">
              {accepts.map(({icon,label})=>(
                <div key={label} className="accepts-item"><span>{icon}</span>{label}</div>
              ))}
            </div>
            <p style={{color:"#6b7280",fontSize:"0.76rem",marginTop:10,fontStyle:"italic"}}>If it grew from the ground, came from a hen, or was made by bees — it belongs here.</p>
          </div>

          <div className="free-badge">🛒 FreshFinder is <strong>always free for shoppers.</strong> Vendors support the platform — keeping fresh food findable for everyone.</div>

          <div className="tiers-grid">
            <div className="tier-card">
              <div className="tier-icon">🌱</div>
              <div className="tier-name">Basic</div>
              <div className="tier-price">Free <span>always</span></div>
              <div className="tier-desc">Community-submitted. For the farmer who just wants to be found — no tech required.</div>
              <ul className="tier-features">
                {["Name & what you sell","Phone number","General location","Submitted by a regular customer — farmer doesn't need an account"].map(f=><li key={f} className="tier-feature">{f}</li>)}
              </ul>
              <button className="tier-btn tb-outline">Submit a Neighbor</button>
            </div>
            <div className="tier-card">
              <div className="tier-icon">🌿</div>
              <div className="tier-name">Plus</div>
              <div className="tier-price">$5 <span>/month</span></div>
              <div className="tier-desc">Simple self-managed listing. Get found, get contacted.</div>
              <ul className="tier-features">
                {["Profile photo","Contact info","Product tags","GPS directions to your stand","Manage your own listing"].map(f=><li key={f} className="tier-feature">{f}</li>)}
              </ul>
              <button className="tier-btn tb-outline">Apply for Plus</button>
            </div>
            <div className="tier-card featured">
              <div className="tier-pop">Most Popular</div>
              <div className="tier-icon">🌳</div>
              <div className="tier-name">Premium</div>
              <div className="tier-price">$15 <span>/month</span></div>
              <div className="tier-desc">Your full farm page. Think Facebook — for your farm.</div>
              <ul className="tier-features">
                {["Everything in Plus","Farm header photo","Posts with photos","Share daily updates","Photo gallery","Customer messaging","Fresh Hauls on your page","Verified buyer reviews"].map(f=><li key={f} className="tier-feature">{f}</li>)}
              </ul>
              <button className="tier-btn tb-fill">Apply for Premium</button>
            </div>
          </div>

          <div className="app-form">
            <h3>Vendor Application</h3>
            <p>All vendors welcome — as long as you grow it. We'll review your application within 2 business days.</p>
            <div className="form-group"><label className="form-label">Farm or Stand Name</label><input className="form-input" placeholder="e.g. Sunshine Acres"/></div>
            <div className="form-group"><label className="form-label">Your Name</label><input className="form-input" placeholder="First and last name"/></div>
            <div className="form-group"><label className="form-label">Phone Number</label><input className="form-input" placeholder="(555) 000-0000"/></div>
            <div className="form-group"><label className="form-label">City & State</label><input className="form-input" placeholder="e.g. Millbrook, OH"/></div>
            <div className="form-group"><label className="form-label">What do you grow or sell?</label><input className="form-input" placeholder="e.g. Vegetables, eggs, honey, seedlings..."/></div>
            <div className="form-group"><label className="form-label">Membership Tier</label>
              <select className="form-select"><option>Plus — $5/month</option><option>Premium — $15/month</option></select>
            </div>
            <div className="form-group"><label className="form-label">Tell us about your farm</label>
              <textarea className="form-input" rows={3} placeholder="Your story — how long you've been growing, what makes your products special..."></textarea>
            </div>
            <button className="form-submit">Submit Application 🌱</button>
          </div>

          <div className="community-teaser">
            <h2>The Vendor Community 🚜</h2>
            <span className="community-soul">"A tractor breaks down? The other farmers come."</span>
            <p>Coming soon — a private space for all Fresh Finder vendors to connect, trade ideas, swap surplus, and help each other grow. Open to every tier. Because that's what farmers do.</p>
            <div className="coming-badge">Coming Soon</div>
            <div className="comm-feats">
              {[
                {icon:"🆘",title:"Help Needed",text:"Equipment down, need a hand — your neighbors are here"},
                {icon:"🔄",title:"Trading Post",text:"Swap seedlings, tools, or surplus produce"},
                {icon:"❓",title:"Ask the Community",text:"200 farmers know more than one — just ask"},
                {icon:"🎉",title:"Wins & Celebrations",text:"First strawberries of the season deserve applause"},
              ].map(({icon,title,text})=>(
                <div key={title} className="comm-feat">
                  <div className="comm-feat-icon">{icon}</div>
                  <div className="comm-feat-title">{title}</div>
                  <div className="comm-feat-text">{text}</div>
                </div>
              ))}
            </div>
          </div>
        </div>}

        <footer className="footer">
          <div className="footer-logo">🌱 FreshFinder</div>
          <p>Connecting small farms to the people who love them. · Always free for shoppers.</p>
        </footer>

        {/* BOTTOM NAV — SVG icons */}
        <div className="bnav">
          {navItems.map(({id,label})=>{
            const active = activeNav===id;
            return (
              <button key={id} className={`bnb ${active?"active":""}`} onClick={()=>goTo(id)}>
                {Icons[id](active)}
                <span className="bnb-label">{label}</span>
              </button>
            );
          })}
        </div>

      </div>
    </>
  );
}

function VCard({v,onClick}) {
  return (
    <div className="vcard" onClick={onClick}>
      <div className="vcard-img" style={{background:v.bg}}>{v.emoji}</div>
      <div className="vcard-body">
        <span className={`vbadge vb-${v.tier}`}>{v.tier==="premium"?"⭐ Premium":v.tier==="plus"?"Plus":"Basic"}</span>
        <div className="vcard-name">{v.name}</div>
        <div className="vcard-loc">📍 {v.location}</div>
        {v.blurb&&<div className="vcard-blurb">{v.blurb}</div>}
        <div className="vtags">{v.tags.map(t=><span key={t} className="vtag">{t}</span>)}</div>
      </div>
    </div>
  );
}

function HaulCard({h}) {
  return (
    <div className="haul-card">
      <div className="haul-bg" style={{background:h.bg}}>{h.emoji}</div>
      <div className="haul-overlay">
        <div className="haul-title">{h.title}</div>
        <div className="haul-user">{h.user}</div>
      </div>
    </div>
  );
}
