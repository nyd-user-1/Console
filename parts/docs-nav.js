/* The docs list in the LeftInsetPanel (2026-11-30): one list, here, in the SideBarMenu's Item and SubItem markup (.sm-row, .sm-tree, .sm-kid),
   so its styles come from parts/sbm.css and parts/appshell.js. A docs page writes <div class="ip ip-left open" data-side="left" data-title="Docs" data-docs-nav></div>
   and parts/inset-panels.js fills it. A group is shut on load unless it holds the page you are on or was left open. */
(() => {
  const NAV = [
    ["How to use Data Commons", "docs.html", [
      ["What is Data Commons?", "docs-what-is.html"],
      ["Key concepts and common tasks", "docs-data-model.html"],
      ["Glossary", "docs-glossary.html"],
      ["Place types", "docs-place-types.html"],
      ["Cite Data Commons", "docs-attribution.html"],
      ["Get support", "docs-support.html"]
    ]],
    ["Data coverage", "docs-datasets.html"],
    ["API - Query data programmatically", "api.html", [
      ["REST (V2)", "docs-api-rest-v2.html", [
        ["Get statistical observations", "docs-api-rest-v2-observation.html"],
        ["Get node properties", "docs-api-rest-v2-node.html"],
        ["Resolve entities", "docs-api-rest-v2-resolve.html"],
        ["Troubleshooting", "docs-api-rest-v2-troubleshooting.html"],
        ["Migrate from V1 to V2", "docs-api-rest-v2-migration.html"]
      ]],
      ["Python (V2)", "docs-api-python-v2.html", [
        ["Tutorials", "docs-api-python-v2-tutorials.html"],
        ["Get statistical observations", "docs-api-python-v2-observation.html"],
        ["Get statistical observations as Pandas DataFrames", "docs-api-python-v2-pandas.html"],
        ["Get node properties", "docs-api-python-v2-node.html"],
        ["Resolve entities", "docs-api-python-v2-resolve.html"],
        ["Migrate from V1 to V2", "docs-api-python-v2-migration.html"]
      ]],
      ["SDMX 3.0", "docs-api-sdmx.html", [
        ["Find available data", "docs-api-sdmx-availability.html"],
        ["Get statistical observations", "docs-api-sdmx-data.html"]
      ]]
    ]],
    ["MCP - Query data interactively with an AI agent", "docs-mcp.html", [
      ["Use MCP", "docs-mcp-run-tools.html"]
    ]],
    ["Analyze data with Google Sheets", "docs-api-sheets.html", [
      ["Tutorials", "docs-api-sheets-tutorials.html"],
      ["Get names associated with DCIDs", "docs-api-sheets-get-name.html"],
      ["Get places contained in another place", "docs-api-sheets-places-in.html"],
      ["Get statistical variable values", "docs-api-sheets-get-variable.html"],
      ["Get node property values", "docs-api-sheets-get-property.html"]
    ]],
    ["Embed data and visualizations in your own website", "docs-api-web-components.html", [
      ["Bar chart", "docs-api-web-components-bar.html"],
      ["Gauge chart", "docs-api-web-components-gauge.html"],
      ["Highlight tile", "docs-api-web-components-highlight.html"],
      ["Line chart", "docs-api-web-components-line.html"],
      ["Map chart", "docs-api-web-components-map.html"],
      ["Pie chart", "docs-api-web-components-pie.html"],
      ["Ranking chart", "docs-api-web-components-ranking.html"],
      ["Scatter plot", "docs-api-web-components-scatter.html"],
      ["Slider control", "docs-api-web-components-slider.html"]
    ]],
    ["Query with SQL/BigQuery", "docs-bigquery.html", [
      ["Query places", "docs-bigquery-query-places.html"],
      ["Query observations and properties of places", "docs-bigquery-query-property-places.html"],
      ["More complex queries", "docs-bigquery-query-more-complex.html"],
      ["Join with external data", "docs-bigquery-query-join-your-data.html"]
    ]],
    ["Contribute to Data Commons", "docs-contributing.html"],
    ["Build your own Data Commons", "docs-custom-dc.html", [
      ["Quickstart", "docs-custom-dc-quickstart.html"],
      ["Prepare and load your own data", "docs-custom-dc-custom-data.html"],
      ["Define custom entities", "docs-custom-dc-custom-entities.html"],
      ["Data config file reference", "docs-custom-dc-config.html"],
      ["Configure the MCP server", "docs-custom-dc-mcp.html"],
      ["Customize the site", "docs-custom-dc-custom-ui.html"],
      ["Build and run images", "docs-custom-dc-image.html"],
      ["Deploy to Google Cloud", "docs-custom-dc-deploy-cloud.html"],
      ["Launch your Data Commons", "docs-custom-dc-launch-cloud.html"],
      ["Advanced (hybrid) setups", "docs-custom-dc-advanced.html"],
      ["Troubleshooting", "docs-custom-dc-troubleshooting.html"],
      ["Frequently asked questions", "docs-custom-dc-faq.html"]
    ]],
    ["Additional resources", "docs-resources.html", [
      ["Papers", "docs-papers.html"],
      ["Educational materials", "docs-courseware.html", [
        ["Data literacy with Data Commons", "docs-courseware-data-literacy.html"],
        ["Introduction to data science", "docs-courseware-intro-data-science.html"]
      ]]
    ]]
  ];
  const kept = () => window.AppShell?.kept?.().docs || {};
  const save = () => { const nav = document.querySelector('.sm-nav[data-title="Docs"]'); if (nav) window.AppShell?.keep?.({ docs: { open: [...nav.querySelectorAll('.sm-row[aria-expanded="true"]')].map(r => r.dataset.href), scroll: nav.closest('.ip-body')?.scrollTop || 0 } }); };
  document.addEventListener('click', e => { if (e.target.closest('.sm-nav')) { save(); setTimeout(save, 0); } }, true);
  addEventListener('pagehide', save);
  window.DocsNav = { NAV, html: () => window.AppShell.navHtml('Docs', NAV, { open: kept().open || [] }), scroll: () => kept().scroll || 0 };
})();
