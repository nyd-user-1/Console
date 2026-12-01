/* DetailPanel (2026-11-29): its markup, one copy; Home writes it with DetailPanel.html(); index.html's script fills and opens it (openItem,
   closeItem, selectTab); the Lab shows it through index.html?embed=1. Its styles: parts/detail-panel.css. */
window.DetailPanel = { html: () => `<div class="overlay-container" id="overlay">
      <div class="overlay-panel thin-scrollbar" id="panel">
        <div class="panel-top">
        <div class="preview" id="d-preview"></div>
        <div class="info">
          <div class="info-head">
          <button class="name" id="d-name" title="Copy name"><span id="d-name-text"></span><span class="copy-icon" data-icon="copy"></span></button>
          <nav class="overlay-menu">
            <span class="stat" id="d-stat" hidden></span>
            <a class="studio-edit-button" id="d-studio" target="_blank" rel="noopener"><span>Explore in Lab</span></a>
            <button class="btn" id="d-expand" aria-label="Maximize" data-icon="arrow-up"></button>
            <button class="btn" id="d-close" aria-label="Close" data-icon="x"></button>
          </nav>
          </div>
          <p class="desc" id="d-desc"></p>
          <div class="group" id="d-badges"></div>
          <div class="group buttons">
            <div class="menu" id="m-go"></div>
            <div class="menu" id="m-more"></div>
          </div>
        </div>
        </div>
        <div class="tab-list" role="tablist" id="d-tabs">
          <button class="tab" role="tab" data-tab="4" aria-selected="true" id="tab-about">About</button>
          <button class="tab" role="tab" data-tab="7" aria-selected="false">Card</button>
          <button class="tab" role="tab" data-tab="8" aria-selected="false" data-dbtab>Tables</button>
          <button class="tab" role="tab" data-tab="9" aria-selected="false" data-dbtab>Fields</button>
          <button class="tab" role="tab" data-tab="11" aria-selected="false" data-dctab hidden>Charts</button>
          <button class="tab" role="tab" data-tab="1" aria-selected="false">Code</button>
          <button class="tab" role="tab" data-tab="10" aria-selected="false">Prompts</button>
          <button class="tab" role="tab" data-tab="5" aria-selected="false" data-dbtab>Dictionary</button>
          <button class="tab" role="tab" data-tab="6" aria-selected="false" data-dbtab>ERD</button>
          <button class="tab" role="tab" data-tab="0" aria-selected="false">Related</button>
          <button class="tab" role="tab" data-tab="2" aria-selected="false">Use Case</button>
          <div class="menu tab-kb" id="m-tabkb"></div>
        </div>
        <div class="tabs-wrap" id="d-tabwrap"><div class="tabs-inner">
        <div class="tab-panels">
          <section class="tab-panel on thin-scrollbar" data-panel="4"><div class="about" id="d-about"></div></section>
          <section class="tab-panel thin-scrollbar" data-panel="7"><div class="kc" id="d-card"></div></section>
          <section class="tab-panel thin-scrollbar" data-panel="8"><div class="tbls" id="d-tables"></div></section>
          <section class="tab-panel thin-scrollbar" data-panel="9"><div class="flds" id="d-fields"></div></section>
          <section class="tab-panel thin-scrollbar" data-panel="11"><div class="dcw" id="d-charts"></div></section>
          <section class="tab-panel thin-scrollbar" data-panel="5"><div class="dict" id="d-dict"></div></section>
          <section class="tab-panel thin-scrollbar" data-panel="6"><div class="erd" id="d-erd"></div></section>
          <section class="tab-panel thin-scrollbar" data-panel="1"><div class="kcode" id="d-code"></div></section>
          <section class="tab-panel thin-scrollbar" data-panel="10"><div class="prompts" id="d-prompts"></div></section>
          <section class="tab-panel thin-scrollbar" data-panel="2"><div class="showcase" id="d-showcase"></div><div class="sia" id="d-sia"></div></section>
          <section class="tab-panel thin-scrollbar" data-panel="0"><div class="plate related"><div class="grid" id="d-related"></div></div><button type="button" class="see-all" id="d-rel-all" hidden>See all</button></section>
        </div>
        </div></div>
      </div>
    </div>` };
