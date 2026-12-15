export const REPO_FULL_NAME = "cloud-itonami/app-itonami-hirameki-patents" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-hirameki-patents-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.hiramekipatents" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiHiramekiPatents" as const;
export const ONTOLOGY_DISPLAY_NAME = "Hirameki Patent Corpus Ontology" as const;
export const ONTOLOGY_SUMMARY = "A citation-graph ontology for the hirameki public-patent bibliographic corpus, modelling patents, citation edges, assignees, jurisdictions, and EPO custody nodes with governance invariants that enforc" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/hirameki-patents-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PatentRecord": "entityId",
  "CitationEdge": "entityId",
  "AssigneeEntity": "entityId",
  "JurisdictionRegion": "entityId",
  "EpoCustodyNode": "entityId",
  "CorpusRelease": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "harvest-patent-record": {
    "objectType": "PatentRecord",
    "primaryKey": "entityId"
  },
  "register-citation-edge": {
    "objectType": "CitationEdge",
    "primaryKey": "entityId"
  },
  "promote-frontier-patent": {
    "objectType": "PatentRecord",
    "primaryKey": "entityId"
  },
  "publish-corpus-release": {
    "objectType": "CorpusRelease",
    "primaryKey": "entityId"
  },
  "attest-custody-node": {
    "objectType": "EpoCustodyNode",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
