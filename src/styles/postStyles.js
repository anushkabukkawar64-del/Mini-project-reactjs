const postStyles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Playfair+Display:wght@700&display=swap');
  @keyframes shake {
    0%,100%{transform:translateX(0)}
    15%{transform:translateX(-6px)}
    30%{transform:translateX(6px)}
    45%{transform:translateX(-4px)}
    60%{transform:translateX(4px)}
    75%{transform:translateX(-2px)}
    90%{transform:translateX(2px)}
  }
  @keyframes slideDown {
    from{opacity:0;transform:translateY(-12px) scale(0.98)}
    to{opacity:1;transform:translateY(0) scale(1)}
  }
  @keyframes likePop {
    0%{transform:scale(1)}
    40%{transform:scale(1.35)}
    70%{transform:scale(0.9)}
    100%{transform:scale(1)}
  }
  .post-ta {
    width:100%;min-height:90px;
    padding:0;
    font-family:'DM Sans',sans-serif;
    font-size:16px;line-height:1.65;
    color:rgba(235,225,255,0.92);
    background:transparent;
    border:none;outline:none;resize:none;
    caret-color:#a78bfa;
  }
  .post-ta::placeholder{color:rgba(160,130,220,0.35)}
  .ta-wrap {
    border:1.5px solid rgba(140,100,255,0.25);
    border-radius:12px;padding:12px 14px;
    transition:border-color 0.2s, box-shadow 0.2s;
    background:rgba(255,255,255,0.04);
  }
  .ta-wrap:focus-within {
    border-color:rgba(180,130,255,0.55);
    box-shadow:0 0 0 3px rgba(124,58,237,0.15);
    background:rgba(255,255,255,0.06);
  }
  .ta-wrap.danger {
    border-color:rgba(239,68,68,0.7) !important;
    box-shadow:0 0 0 3px rgba(239,68,68,0.15) !important;
  }
  .ta-wrap.shaking { animation:shake 0.4s ease; }
  .post-btn {
    padding:10px 24px;
    background:linear-gradient(135deg,#7c3aed,#a855f7);
    color:#fff;font-size:14px;font-weight:600;
    font-family:'DM Sans',sans-serif;
    border:none;border-radius:50px;cursor:pointer;
    transition:transform 0.15s, box-shadow 0.15s, opacity 0.2s;
    box-shadow:0 4px 20px rgba(124,58,237,0.45);
  }
  .post-btn:hover:not(:disabled){transform:translateY(-2px);box-shadow:0 8px 28px rgba(124,58,237,0.6)}
  .post-btn:active:not(:disabled){transform:scale(0.95)}
  .post-btn:disabled{opacity:0.3;cursor:not-allowed;box-shadow:none}
  .tb-icon{opacity:0.45;transition:opacity 0.15s,color 0.15s;cursor:pointer}
  .tb-icon:hover{opacity:0.9}
  .like-btn{background:none;border:none;cursor:pointer;padding:4px 8px;border-radius:20px;
    display:flex;align-items:center;gap:5px;
    font-family:'DM Sans',sans-serif;font-size:13px;
    transition:background 0.15s,color 0.15s;color:rgba(180,150,255,0.55);}
  .like-btn:hover{background:rgba(168,85,247,0.12);color:rgba(200,160,255,0.9)}
  .like-btn.liked{color:#f472b6}
  .like-btn.liked:hover{background:rgba(244,114,182,0.12)}
  .like-btn.popping svg{animation:likePop 0.35s ease}
`;

export default postStyles;