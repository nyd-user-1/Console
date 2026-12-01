/* The glossary every page's LeftSidePanel shows (2026-11-29). One list, read by the Glossary tab.
   group: 'NYSgpt' = the words NYSgpt uses (proposed: true until agreed); 'Data.gov Harvester' = harvest.data.gov's own
   glossary, verbatim; 'Standards' = the metadata standards those pages name. */
window.GLOSSARY = [
  { term: 'Catalog', group: 'NYSgpt', proposed: true, def: 'A list of datasets, each described by metadata: title, publisher, last update and links. An agency\'s data.json file is its catalog. Data.gov\'s catalog combines 804 of them. NYSgpt\'s catalog is its list of databases and tables.' },
  { term: 'Dataset', group: 'NYSgpt', proposed: true, def: 'One entry in a publisher\'s catalog: metadata plus one or more distributions (files or API links). The term comes from DCAT-US. A dataset can be one table (a single CSV file) or a whole database (BLS\'s Local Area Unemployment Statistics is one dataset with thousands of series). NYSgpt uses "dataset" only for the publisher\'s catalog entry; once loaded, it becomes one or more tables.' },
  { term: 'Database', group: 'NYSgpt', proposed: true, def: 'A group of related tables in NYSgpt, from one source or on one subject, whose fields join. Example: Banks, 8 tables from FDIC BankFind.' },
  { term: 'Table', group: 'NYSgpt', proposed: true, def: 'Rows (records) and named columns (fields), where every row means the same kind of thing. The unit NYSgpt loads, profiles and queries.' },
  { term: 'View', group: 'NYSgpt', proposed: true, def: 'A saved query over one or more tables: the fields chosen, the filters, the sort and the joins. A view stores no data; it runs against its tables each time it opens.' },
  { term: 'Viz', group: 'NYSgpt', proposed: true, def: 'A chart, map or other picture drawn from a table or a view.' },
  { term: 'Facet', group: 'NYSgpt', proposed: true, def: 'One version of the same number: the same variable for the same place, from one source, measuring method and time period. New York\'s unemployment rate has three facets, all from BLS: monthly seasonally adjusted, monthly not seasonally adjusted, and annual. "Explore other facets" opens the list to pick from. The term comes from Data Commons. A search filter (Organization, Format, Type) is a filter.' },
  { term: 'Filter', group: 'NYSgpt', def: 'A way to narrow a list or search results by a shared value, such as Organization, Format, Type or Topic, usually with a count beside each value.' },
  { term: 'Distribution', group: 'NYSgpt', def: 'One way to get a dataset: a file download (CSV, ZIP, shapefile) or an API endpoint. The term comes from DCAT-US.' },
  { term: 'Field', group: 'NYSgpt', def: 'One column of a table, with a name, a type and a definition in the data dictionary.' },
  { term: 'Record', group: 'NYSgpt', def: 'One row of a table. The Data.gov Harvester uses "record" for one dataset\'s metadata entry in a catalog: "Records: 31" on a harvest source means 31 datasets.' },
  { term: 'Data dictionary', group: 'NYSgpt', def: 'The list of a table\'s fields, each with its type and definition.' },
  { term: 'Organization', group: 'NYSgpt', def: 'The agency, office or government that publishes datasets. Data.gov lists 127.' },
  { term: 'Harvest source', group: 'NYSgpt', def: 'A catalog that Data.gov reads on a schedule: one data.json file, or a web folder of metadata files.' },
  { term: 'Source', group: 'NYSgpt', def: 'The organization or system a table\'s data comes from, credited on the table and on the Sources page.' },

  { term: 'Frequency', group: 'Data.gov Harvester', def: 'how often the harvest source is harvested ( i.e. extracted, transformed, and loaded into our catalog ). examples include "weekly", "daily", and "manual"' },
  { term: 'Source type', group: 'Data.gov Harvester', def: 'either a single document ( e.g. data.json ) or a web-accessible folder with many documents' },
  { term: 'Schema type', group: 'Data.gov Harvester', def: 'the metadata standard of the document(s). examples include ISO19115-1, ISO19115-2, CSDGM, and DCAT-US. only 1 schema can be used per harvest source.' },
  { term: 'Notification emails', group: 'Data.gov Harvester', def: 'email addresses to receive harvesting information' },
  { term: 'Records unchanged', group: 'Data.gov Harvester', def: 'our harvesting process pulls data from our internal database and your external source and compares them to determine which records need to be created, updated, deleted, or ignored on our end. "ignored" means nothing needs to be done. we have the most recent copy of your record. in comparison to "created", let\'s say, where we don\'t have a copy of your record and need to create it on our end.' },
  { term: 'Job Error', group: 'Data.gov Harvester', def: 'also known as "critical" errors are ones which prevent the harvester from determining which operations to run on records. for example, if the harvester receives a 404 http error code when attempting to download your document this would produce a "Job Error".' },
  { term: 'Record Error', group: 'Data.gov Harvester', def: 'also known as "non-critical" errors are ones which occur at the record level after the harvester has determined which operations to run. examples include validation and transformation failure.' },
  { term: 'Notification frequency', group: 'Data.gov Harvester', def: 'when notification emails are sent out. Choices being "on_error", "on_error_or_update", and "always".' },
  { term: 'Collection parent URL', group: 'Data.gov Harvester', def: 'the URL of an ISO-format XML file to use as the parent dataset for all of this collection of datasets' },

  { term: 'DCAT-US', group: 'Standards', def: 'The federal metadata standard for describing datasets in a catalog, based on the W3C\'s DCAT vocabulary. Version 1.1 is the data.json schema from OMB M-13-13; version 3.0 adds dataset series, agents, quality and more. BLS\'s catalog uses 3.0 (schema type dcatus3.0).' },
  { term: 'data.json', group: 'Standards', def: 'A federal agency\'s public data inventory: one JSON file listing every dataset, usually at agency.gov/data.json, in DCAT-US format.' },
  { term: 'WAF', group: 'Standards', def: 'Web Accessible Folder: a web directory of metadata files, one per dataset, that a harvester reads in full. The Harvester calls this source type "waf"; a folder of folders is "waf-collection".' },
  { term: 'ISO 19115', group: 'Standards', def: 'The international metadata standard for geographic data. Census Bureau map files are described in ISO 19115-2.' },
  { term: 'CSDGM', group: 'Standards', def: 'Content Standard for Digital Geospatial Metadata, the older FGDC standard for geographic metadata.' },
];
