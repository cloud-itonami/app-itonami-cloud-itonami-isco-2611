export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-2611" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-261-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.legalpracticeisco2611" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco2611" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Legal Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent legal practice covering case-file intake, document binding, actor-governed workflow, and audit-ledger provenance under ISCO-08 2611." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/legal-practice-isco-2611-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CaseFile": "entityId",
  "DocumentRecord": "entityId",
  "PracticeActor": "entityId",
  "GovernorPolicy": "entityId",
  "AuditLedgerEntry": "entityId",
  "PartyRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "intake-case-file": {
    "objectType": "CaseFile",
    "primaryKey": "entityId"
  },
  "bind-document-to-case": {
    "objectType": "DocumentRecord",
    "primaryKey": "entityId"
  },
  "escalate-for-approval": {
    "objectType": "PracticeActor",
    "primaryKey": "entityId"
  },
  "commit-case-decision": {
    "objectType": "CaseFile",
    "primaryKey": "entityId"
  },
  "hold-actor-state": {
    "objectType": "PracticeActor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
