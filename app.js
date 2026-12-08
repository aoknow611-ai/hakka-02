(() => {
  const $ = (q, root=document) => root.querySelector(q);
  const state = { category:"全部", dialect:"四縣腔", sections:{}, generated:0 };
  const toast = (message) => { const el=$("#toast"); el.textContent=message; el.classList.add("show"); clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove("show"),2400); };
  async function copy(text, label="已複製") { try { if(navigator.clipboard && window.isSecureContext) await navigator.clipboard.writeText(text); else { const box=document.createElement("textarea"); box.value=text; box.style.position="fixed"; box.style.opacity="0"; document.body.append(box); box.select(); const ok=document.execCommand("copy"); box.remove(); if(!ok) throw Error("copy failed"); } toast(`${label} ✓`); return true; } catch { toast("複製失敗，請確認瀏覽器權限"); return false; } }
  const escapeHtml = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#39;"}[c]));
  function getPronunciation(text,dialect=state.dialect) {
    const entries=[...HAKKA_DICTIONARY].sort((a,b)=>b.hakka.length-a.hakka.length);
    const pieces=Array.from(text); const result={hanzi:[],pinyin:[],phonetic:[]};
    for(let i=0;i<pieces.length;) {
      if(/\s/.test(pieces[i])) { result.hanzi.push(pieces[i]); result.pinyin.push(pieces[i]); result.phonetic.push(""); i++; continue; }
      const match=entries.find(e=>pieces.slice(i,i+Array.from(e.hakka).length).join("")===e.hakka);
      if(match) { const n=Array.from(match.hakka).length; result.hanzi.push(match.hakka); result.pinyin.push(dialect==="海陸腔"?match.hai:match.four); result.phonetic.push(match.ai_phonetic); i+=n; }
      else { result.hanzi.push(pieces[i]); result.pinyin.push(`${pieces[i]}[待補拼音]`); result.phonetic.push(`${pieces[i]}[待補擬音]`); i++; }
    }
    return {hanzi:result.hanzi.join(""),pinyin:result.pinyin.join(" ").replace(/\s+([，。！？、])/g,"$1"),phonetic:result.phonetic.filter(Boolean).join(" ")};
  }
  function renderDictionary() {
    const query=$("#dict-search").value.trim().toLocaleLowerCase();
    const entries=HAKKA_DICTIONARY.filter(x=>(state.category==="全部"||x.category===state.category)&&(!query||[x.hakka,x.four,x.hai,x.meaning,x.ai_phonetic].some(v=>v.toLocaleLowerCase().includes(query))));
    $("#dictionary-list").innerHTML=entries.length?entries.map(x=>`<article class="word-card"><div class="word-top"><span class="word-hanzi">${escapeHtml(x.hakka)}</span><span class="tag">${escapeHtml(x.category)}</span></div><p class="meaning">${escapeHtml(x.meaning)}</p><div class="word-detail"><span>四縣腔</span><code>${escapeHtml(x.four)}</code></div><div class="word-detail"><span>海陸腔</span><code>${escapeHtml(x.hai)}</code></div><div class="phonetic-box"><span>AI 歌唱擬音</span><strong>${escapeHtml(x.ai_phonetic)}</strong></div><p class="mouth-tip">歌唱提示：放慢尾音，依熟悉腔口調整聲調。</p><button class="text-button" data-copy-word="${escapeHtml(x.ai_phonetic)}">複製詞語擬音 ↗</button></article>`).join(""):`<div class="empty-state">找不到符合的詞彙，試試別的拼音或關鍵字。</div>`;
  }
  function initDictionary() {
    $("#category-chips").innerHTML=HAKKA_CATEGORIES.map(c=>`<button class="chip ${c===state.category?"active":""}" data-category="${c}">${c}</button>`).join("");
    $("#category-chips").addEventListener("click",e=>{const b=e.target.closest("[data-category]");if(!b)return;state.category=b.dataset.category;$("#category-chips .active")?.classList.remove("active");b.classList.add("active");renderDictionary();});
    $("#dict-search").addEventListener("input",renderDictionary); $("#dictionary-list").addEventListener("click",e=>{const b=e.target.closest("[data-copy-word]");if(b)copy(b.dataset.copyWord,"詞語擬音已複製");}); renderDictionary();
  }
  function convertPhrase() { const text=$("#phrase-input").value.trim(); const p=getPronunciation(text,state.dialect); $("#phrase-pinyin").textContent=text?p.pinyin:"轉換結果會顯示在這裡"; $("#phrase-phonetic").textContent=text?p.phonetic:"Suno 擬音結果"; $("#converter-dialect").textContent=state.dialect; }
  function stylePrompt() { const theme=$("#theme-select").value, genre=$("#genre-select").value, mood=$("#mood-select").value; const base=HAKKA_LYRIC_TEMPLATES[theme].style; $("#style-prompt-text").textContent=`${base} Genre direction: ${genre}. Mood: ${mood.toLowerCase()}. Hakka lyrics, ${state.dialect} pronunciation, clear diction, expressive but natural vocal delivery.`; }
  function renderStudio() {
    const theme=$("#theme-select").value, template=HAKKA_LYRIC_TEMPLATES[theme]; state.sections={};
    $("#lyric-editor").innerHTML=LYRIC_SECTIONS.map(section=>{ const text=(template.sections[section]||[]).join("\n"); const converted=getPronunciation(text,state.dialect); state.sections[section]={hanzi:text,pinyin:converted.pinyin,phonetic:converted.phonetic}; return `<article class="lyric-card" data-section="${section}"><div class="lyric-card-head"><h3>${section}</h3><button class="text-button translate-section">↻ 自動轉譯為 Suno 擬音／拼音</button></div><label>客語漢字<textarea class="hanzi-edit" rows="4">${escapeHtml(text)}</textarea></label><div class="dual-fields"><label>客語拼音<textarea class="pinyin-edit" rows="4">${escapeHtml(converted.pinyin)}</textarea></label><label>Suno 多國語擬音<textarea class="phonetic-edit" rows="4">${escapeHtml(converted.phonetic)}</textarea></label></div></article>`; }).join("");
    $("#lyric-editor").oninput=e=>{const card=e.target.closest(".lyric-card");if(card&&e.target.matches(".hanzi-edit")){const d=getPronunciation(e.target.value,state.dialect);card.querySelector(".pinyin-edit").value=d.pinyin;card.querySelector(".phonetic-edit").value=d.phonetic;updateSection(card);}};
    $("#lyric-editor").onclick=e=>{const b=e.target.closest(".translate-section");if(!b)return;const card=b.closest(".lyric-card"),d=getPronunciation(card.querySelector(".hanzi-edit").value,state.dialect);card.querySelector(".pinyin-edit").value=d.pinyin;card.querySelector(".phonetic-edit").value=d.phonetic;updateSection(card);toast("此段已轉譯");};
    stylePrompt();
  }
  function updateSection(card) { state.sections[card.dataset.section]={hanzi:card.querySelector(".hanzi-edit").value,pinyin:card.querySelector(".pinyin-edit").value,phonetic:card.querySelector(".phonetic-edit").value}; }
  function syncSections(){document.querySelectorAll(".lyric-card").forEach(updateSection);}
  function formatted(field){syncSections();return LYRIC_SECTIONS.map(s=>`${s}\n${(state.sections[s]?.[field]||"").trim()}`).join("\n\n");}
  function initStudio() {
    $("#theme-select").innerHTML=Object.keys(HAKKA_LYRIC_TEMPLATES).map(x=>`<option>${x}</option>`).join("");
    $("#theme-select").addEventListener("change",renderStudio); $("#studio-dialect").addEventListener("change",e=>{state.dialect=e.target.value;$("#dialect-select").value=state.dialect;renderStudio();convertPhrase();});
    ["#genre-select","#mood-select"].forEach(q=>$(q).addEventListener("change",stylePrompt));
    $("#new-song").addEventListener("click",()=>{state.generated++;const choices=Object.keys(HAKKA_LYRIC_TEMPLATES);const current=$("#theme-select").value;let next=choices[(choices.indexOf(current)+1+Math.floor(Math.random()*(choices.length-1)))%choices.length];$("#theme-select").value=next;renderStudio();toast(`已載入「${next}」新靈感`);});
    $("#copy-suno").addEventListener("click",()=>copy(formatted("phonetic"),"Suno 歌詞已複製")); $("#copy-roman").addEventListener("click",()=>copy(formatted("pinyin"),"客語拼音已複製")); $("#copy-style").addEventListener("click",()=>copy($("#style-prompt-text").textContent,"Style Prompt 已複製"));
    $("#save-favorite").addEventListener("click",saveFavorite); renderStudio();
  }
  function loadFavorites(){try{return JSON.parse(localStorage.getItem("hakka-song-favorites")||"[]");}catch{return [];}}
  function saveFavorite(){syncSections();const item={id:Date.now(),created:new Date().toLocaleString("zh-TW"),theme:$("#theme-select").value,style:$("#style-prompt-text").textContent,sections:JSON.parse(JSON.stringify(state.sections))};const list=loadFavorites();list.unshift(item);localStorage.setItem("hakka-song-favorites",JSON.stringify(list));renderFavorites();toast("已完整儲存至靈感庫");}
  function renderFavorites(){const list=loadFavorites();$("#favorite-count").textContent=list.length;$("#favorites-list").innerHTML=list.length?list.map(x=>`<article class="favorite-card"><div><span class="tag">${escapeHtml(x.theme||"我的歌曲")}</span><h3>${escapeHtml(x.theme||"客語歌曲企劃")}</h3><p class="favorite-date">${escapeHtml(x.created||"")}</p><p class="favorite-style">${escapeHtml(x.style||"")}</p></div><div class="favorite-actions"><button class="button button-small" data-fav-copy="${x.id}">📋 複製 Suno 歌詞</button><button class="button button-outline button-small" data-fav-roman="${x.id}">複製拼音</button><button class="text-button danger" data-fav-delete="${x.id}">刪除</button></div></article>`).join(""):`<div class="empty-state">還沒有收藏。把喜歡的段落存起來，之後可以再複製或修改。</div>`;}
  function initFavorites(){ $("#favorites-list").addEventListener("click",e=>{const b=e.target.closest("[data-fav-copy],[data-fav-roman],[data-fav-delete]");if(!b)return;const id=Number(b.dataset.favCopy||b.dataset.favRoman||b.dataset.favDelete),list=loadFavorites(),item=list.find(x=>x.id===id);if(b.hasAttribute("data-fav-delete")){localStorage.setItem("hakka-song-favorites",JSON.stringify(list.filter(x=>x.id!==id)));renderFavorites();toast("已刪除收藏");return;}const field=b.hasAttribute("data-fav-roman")?"pinyin":"phonetic";copy(LYRIC_SECTIONS.map(s=>`${s}\n${item?.sections?.[s]?.[field]||""}`).join("\n\n"),field==="pinyin"?"拼音版已複製":"Suno 歌詞已複製");});renderFavorites();}
  function init(){initDictionary();initStudio();initFavorites();$("#phrase-input").addEventListener("input",convertPhrase);$("#copy-phrase-phonetic").addEventListener("click",()=>{const t=$("#phrase-input").value.trim();if(!t){toast("請先輸入客語短句");return;}copy(getPronunciation(t,state.dialect).phonetic,"Suno 純擬音已複製");});$("#dialect-select").addEventListener("change",e=>{state.dialect=e.target.value;$("#studio-dialect").value=state.dialect;$("#converter-dialect").textContent=state.dialect;convertPhrase();renderStudio();});}
  document.addEventListener("DOMContentLoaded",init);
})();
