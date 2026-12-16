export const REPO_FULL_NAME = "cloud-itonami/app-itonami-kudamori" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-kudamori-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.kudamoripipecleaning" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiKudamori" as const;
export const ONTOLOGY_DISPLAY_NAME = "Kudamori Pipe-Cleaning Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for sewer and confined-space in-pipe cleaning robotics covering atmosphere gating, pipe navigation, hydro-jetting campaigns, and effluent handoff." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "kudamoriPipeCleaningToRepositoryAnchor",
    "fromObject": "PipeSegment",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "kudamoriPipeCleaningToCanonicalParent",
    "fromObject": "PipeSegment",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/kudamori-pipe-cleaning-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "PipeSegment": "entityId",
  "AtmosphereReading": "entityId",
  "PipeCrawler": "entityId",
  "PipeInspection": "entityId",
  "CleaningCampaign": "entityId",
  "EffluentHandoff": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "approve-atmosphere-entry": {
    "objectType": "AtmosphereReading",
    "primaryKey": "entityId"
  },
  "complete-inspection-pass": {
    "objectType": "PipeInspection",
    "primaryKey": "entityId"
  },
  "dispatch-crawler-unit": {
    "objectType": "PipeCrawler",
    "primaryKey": "entityId"
  },
  "launch-jetting-campaign": {
    "objectType": "CleaningCampaign",
    "primaryKey": "entityId"
  },
  "record-effluent-handoff": {
    "objectType": "EffluentHandoff",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
