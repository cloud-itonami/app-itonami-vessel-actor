import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-vessel-actor under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objActorIdentity = defineObject({
  apiName: "ActorIdentity",
  displayName: "Actor Identity",
  pluralDisplayName: "Actor Identitys",
  description: "The DID-based identity document that anchors the vessel-actor as a governed actor definition rather than a running service.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didValue: str(),
    pdsEndpoint: str(),
    appViewEndpoint: str(),
    isDeclared: bool(),
    lastResolvedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPipelineManifest = defineObject({
  apiName: "PipelineManifest",
  displayName: "Pipeline Manifest",
  pluralDisplayName: "Pipeline Manifests",
  description: "The actor-manifest.jsonld declaration of 16 pipelines including xrpc, cron, and subscribeRepos variants.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestVersion: str(),
    totalPipelineCount: int(),
    xrpcPipelineCount: int(),
    cronPipelineCount: int(),
    subscribeReposPipelineCount: int(),
    subActorPathCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaPlanningCell = defineObject({
  apiName: "KotobaPlanningCell",
  displayName: "Kotoba Planning Cell",
  pluralDisplayName: "Kotoba Planning Cells",
  description: "A single cell within the murakumo.kotoba boundary that computes a plan and returns it as data without performing effects.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellIndex: int(),
    attestationGateCount: int(),
    emitsPutRecord: bool(),
    isPureBoundary: bool(),
    lastEvaluatedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttestationGate = defineObject({
  apiName: "AttestationGate",
  displayName: "Attestation Gate",
  pluralDisplayName: "Attestation Gates",
  description: "A single attestation requirement that gates entry into a Kotoba planning cell.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateName: str(),
    isMandatory: bool(),
    verificationMethod: str(),
    lastVerifiedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStorageProfile = defineObject({
  apiName: "StorageProfile",
  displayName: "Storage Profile",
  pluralDisplayName: "Storage Profiles",
  description: "The storage-profile.edn declaration specifying the local DataScript query, append-only, kotobase head storage strategy.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileKind: str(),
    isAppendOnly: bool(),
    usesLocalDataScript: bool(),
    kotobaseHead: str(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDependencyFloor = defineObject({
  apiName: "DependencyFloor",
  displayName: "Dependency Floor",
  pluralDisplayName: "Dependency Floors",
  description: "An explicit dependency floor pin in deps.edn that prevents silent version drift from sibling repositories.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    groupId: str(),
    artifactId: str(),
    pinnedSha: str(),
    isExplicitFloor: bool(),
    lastResolvedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkIdentityDeclaresManifest = defineLink({
  apiName: "identityDeclaresManifest",
  one: {
    object: objActorIdentity,
    metadata: {
      apiName: "manifests",
      displayName: "manifests",
      pluralDisplayName: "manifests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPipelineManifest,
    metadata: {
      apiName: "declaringIdentity",
      displayName: "declaringIdentity",
      pluralDisplayName: "declaringIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkManifestContainsCell = defineLink({
  apiName: "manifestContainsCell",
  one: {
    object: objPipelineManifest,
    metadata: {
      apiName: "cells",
      displayName: "cells",
      pluralDisplayName: "cells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaPlanningCell,
    metadata: {
      apiName: "containingManifest",
      displayName: "containingManifest",
      pluralDisplayName: "containingManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellGatedByAttestation = defineLink({
  apiName: "cellGatedByAttestation",
  one: {
    object: objKotobaPlanningCell,
    metadata: {
      apiName: "gatingAttestations",
      displayName: "gatingAttestations",
      pluralDisplayName: "gatingAttestations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttestationGate,
    metadata: {
      apiName: "gatedCells",
      displayName: "gatedCells",
      pluralDisplayName: "gatedCells",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkManifestBoundToStorage = defineLink({
  apiName: "manifestBoundToStorage",
  one: {
    object: objPipelineManifest,
    metadata: {
      apiName: "storageProfiles",
      displayName: "storageProfiles",
      pluralDisplayName: "storageProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStorageProfile,
    metadata: {
      apiName: "boundManifest",
      displayName: "boundManifest",
      pluralDisplayName: "boundManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdentityPinsDependency = defineLink({
  apiName: "identityPinsDependency",
  one: {
    object: objActorIdentity,
    metadata: {
      apiName: "dependencyFloors",
      displayName: "dependencyFloors",
      pluralDisplayName: "dependencyFloors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDependencyFloor,
    metadata: {
      apiName: "pinningIdentity",
      displayName: "pinningIdentity",
      pluralDisplayName: "pinningIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionResolveActorIdentity = defineCreateObjectAction({
  objectType: objActorIdentity,
  apiName: "resolve-actor-identity",
  displayName: "Resolve Actor Identity",
  description: "Re-resolves the DID document endpoints and updates lastResolvedAt, verifying the actor remains a declaration rather than a running service.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    didValue: reqStr(),
    pdsEndpoint: reqStr(),
    appViewEndpoint: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionValidatePipelineCount = defineCreateObjectAction({
  objectType: objPipelineManifest,
  apiName: "validate-pipeline-count",
  displayName: "Validate Pipeline Count",
  description: "Checks that the declared pipeline counts (12 xrpc, 2 cron, 2 subscribeRepos) sum to the totalPipelineCount of 16 and flags any drift.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    manifestVersion: reqStr(),
    totalPipelineCount: reqInt(),
    xrpcPipelineCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEvaluateCellPurity = defineCreateObjectAction({
  objectType: objKotobaPlanningCell,
  apiName: "evaluate-cell-purity",
  displayName: "Evaluate Cell Purity",
  description: "Verifies that the cell remains a pure boundary computation with no side effects and updates isPureBoundary and lastEvaluatedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellIndex: reqInt(),
    attestationGateCount: reqInt(),
    emitsPutRecord: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyAttestationChain = defineCreateObjectAction({
  objectType: objAttestationGate,
  apiName: "verify-attestation-chain",
  displayName: "Verify Attestation Chain",
  description: "Runs the verification method against the current attestation state and updates lastVerifiedAt and isMandatory if the gate has been revoked.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateName: reqStr(),
    isMandatory: reqBool(),
    verificationMethod: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSyncStorageProfile = defineCreateObjectAction({
  objectType: objStorageProfile,
  apiName: "sync-storage-profile",
  displayName: "Sync Storage Profile",
  description: "Synchronizes the kotobase head reference and confirms append-only integrity, updating lastSyncedAt.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileKind: reqStr(),
    isAppendOnly: reqBool(),
    usesLocalDataScript: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPinDependencyFloor = defineCreateObjectAction({
  objectType: objDependencyFloor,
  apiName: "pin-dependency-floor",
  displayName: "Pin Dependency Floor",
  description: "Re-resolves the pinned git SHA for the dependency and updates lastResolvedAt, ensuring the explicit floor has not drifted.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    groupId: reqStr(),
    artifactId: reqStr(),
    pinnedSha: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
