/* Hàm viết tắt để soạn đề nhanh và gọn. */
window.EX = {
  /* Câu trắc nghiệm: q, "A|B|C", chỉ số đáp án đúng, giải thích, mã bài */
  M: (q, o, a, e, u) => { const r = { q, o: o.split('|'), a }; if (e) r.e = e; if (u) r.u = u; return r; },
  /* Câu điền: q (có ____), "đáp án 1|đáp án 2", giải thích, mã bài */
  F: (q, ans, e, u) => { const r = { q, ans: ans.split('|') }; if (e) r.e = e; if (u) r.u = u; return r; },
  /* Lời thoại: "A:xin chào|B:chào bạn" (N = người dẫn) */
  G: str => str.split('|').map(p => { const i = p.indexOf(':'); return { s: p.slice(0, i).trim(), t: p.slice(i + 1).trim() }; }),
  /* Câu nghe có lời thoại riêng */
  ML: (segs, q, o, a, e) => { const r = { segs: window.EX.G(segs), q, o: o.split('|'), a }; if (e) r.e = e; return r; },
  /* Bài Viết ghép câu: gợi ý, "đáp án 1|đáp án 2" */
  W: (w, ans) => ({ w, ans: ans.split('|') })
};
