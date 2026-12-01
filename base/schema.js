(function () {
  const section = document.createElement('section');
  section.className = 'visual-schema';
  section.innerHTML = `<h2>Schéma visuel des tables</h2>
    <p class="hint">Clique sur une table pour afficher ses données. Les traits relient les colonnes utilisées pour les jointures. ★ indique une clé primaire ; ↗ une clé étrangère.</p>
    <div class="schema-scroll"><div class="schema-canvas">
      <svg class="schema-lines" viewBox="0 0 920 610" aria-hidden="true">
        <path d="M 235 220 H 295 V 260 H 360"/><path d="M 560 260 H 645 V 260 H 690"/>
        <path d="M 790 315 V 520 H 560"/><path d="M 360 510 H 285 V 510 H 235"/>
      </svg>
      <button class="schema-card produit" data-table="produit"><strong>produit</strong><span>★ REFEPROD</span><span>DESIPROD</span><span>PUHTPROD</span><span>TTVAPROD</span><span>QTESPROD</span></button>
      <button class="schema-card facturer" data-table="facturer"><strong>facturer</strong><span>★ ↗ NUMEFACT</span><span>★ ↗ REFEPROD</span><span>PUHTURER</span><span>QTEFURER</span></button>
      <button class="schema-card facture" data-table="facture"><strong>facture</strong><span>★ NUMEFACT</span><span>DATEFACT</span><span>↗ NUMECLIE</span></button>
      <button class="schema-card client" data-table="client"><strong>client</strong><span>★ NUMECLIE</span><span>NOMECLIE</span><span>ADRECLIE</span><span>CODPCLIE</span><span>VILLCLIE</span><span>TELECLIE</span><span>↗ NUMEREPR</span></button>
      <button class="schema-card representant" data-table="representant"><strong>representant</strong><span>★ NUMEREPR</span><span>NOMEREPR</span><span>PRENREPR</span><span>ADREREPR</span><span>CODPREPR</span><span>VILLREPR</span></button>
    </div></div><p class="hint">Exemple : <code>client.NUMEREPR = representant.NUMEREPR</code> relie chaque client à son représentant.</p>`;
  document.querySelector('main').appendChild(section);
  const style = document.createElement('style');
  style.textContent = `.visual-schema{grid-column:1/-1}.schema-scroll{overflow:auto;background:#0b1727;border-radius:10px}.schema-canvas{position:relative;width:920px;height:610px}.schema-lines{position:absolute;inset:0;width:920px;height:610px;pointer-events:none}.schema-lines path{fill:none;stroke:#5be3be;stroke-width:3}.schema-card{position:absolute;width:200px;display:flex;flex-direction:column;text-align:left;gap:0;padding:0;overflow:hidden;background:#1a2c43;border:1px solid #5b7695;color:#e8f0fa}.schema-card strong{background:#254f53;padding:9px 12px;color:#a8ffe1}.schema-card span{padding:3px 12px;font:14px/1.3 Consolas,monospace}.schema-card:hover,.schema-card.selected{border-color:#60dfbd;box-shadow:0 0 0 2px #60dfbd}.produit{left:35px;top:125px}.facturer{left:360px;top:160px}.facture{left:690px;top:185px}.client{left:360px;top:438px}.representant{left:35px;top:420px}@media(max-width:650px){.visual-schema{margin-bottom:15px}}`;
  document.head.appendChild(style);
  function highlight() { document.querySelectorAll('.schema-card').forEach(card => card.classList.toggle('selected', card.dataset.table === document.getElementById('tables').value)); }
  section.querySelectorAll('.schema-card').forEach(card => card.addEventListener('click', () => {
    const select = document.getElementById('tables');
    select.value = card.dataset.table;
    select.dispatchEvent(new Event('change'));
    document.getElementById('preview').scrollIntoView({behavior:'smooth',block:'nearest'});
  }));
  document.getElementById('tables').addEventListener('change', highlight);
  const observer = new MutationObserver(highlight);
  observer.observe(document.getElementById('tables'), {childList:true});
})();
