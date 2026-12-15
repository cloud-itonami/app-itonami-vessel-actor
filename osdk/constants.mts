export const REPO_FULL_NAME = "cloud-itonami/app-itonami-vessel-actor" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-vessel-actor-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.vesselactorontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiVesselActor" as const;
export const ONTOLOGY_DISPLAY_NAME = "Vessel Actor Governance Ontology" as const;
export const ONTOLOGY_SUMMARY = "A governed ontology for the maritime actor declaration boundary, modelling actor identity, pipeline manifests, Kotoba planning cells, attestation gates, and storage profiles as first-class Palantir ob" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/vessel-actor-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ActorIdentity": "entityId",
  "PipelineManifest": "entityId",
  "KotobaPlanningCell": "entityId",
  "AttestationGate": "entityId",
  "StorageProfile": "entityId",
  "DependencyFloor": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "resolve-actor-identity": {
    "objectType": "ActorIdentity",
    "primaryKey": "entityId"
  },
  "validate-pipeline-count": {
    "objectType": "PipelineManifest",
    "primaryKey": "entityId"
  },
  "evaluate-cell-purity": {
    "objectType": "KotobaPlanningCell",
    "primaryKey": "entityId"
  },
  "verify-attestation-chain": {
    "objectType": "AttestationGate",
    "primaryKey": "entityId"
  },
  "sync-storage-profile": {
    "objectType": "StorageProfile",
    "primaryKey": "entityId"
  },
  "pin-dependency-floor": {
    "objectType": "DependencyFloor",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
