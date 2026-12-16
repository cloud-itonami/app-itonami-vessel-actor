import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objActorIdentity = defineObject({
  apiName: "ActorIdentity",
  displayName: "Actor Identity",
  pluralDisplayName: "Actor Identitys",
  description: "The DID-based identity document that anchors the vessel-actor as a governed declaration entity, not a running service.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    didValue: str(),
    pdsEndpoint: str(),
    appViewEndpoint: str(),
    isDeclarative: bool(),
    registeredAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPipelineManifest = defineObject({
  apiName: "PipelineManifest",
  displayName: "Pipeline Manifest",
  pluralDisplayName: "Pipeline Manifests",
  description: "The actor-manifest.jsonld declaration of 16 pipelines (xrpc, cron, subscribeRepos) and 7 path-based sub-actors.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    manifestVersion: str(),
    totalPipelineCount: int(),
    xrpcPipelineCount: int(),
    cronPipelineCount: int(),
    subscribeReposCount: int(),
    subActorCount: int(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDependencyFloor = defineObject({
  apiName: "DependencyFloor",
  displayName: "Dependency Floor",
  pluralDisplayName: "Dependency Floors",
  description: "An explicit pinned dependency floor in deps.edn that prevents silent version drift from sibling repositories.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    groupId: str(),
    artifactId: str(),
    pinnedSha: str(),
    isFloorActive: bool(),
    pinnedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAttestationGate = defineObject({
  apiName: "AttestationGate",
  displayName: "Attestation Gate",
  pluralDisplayName: "Attestation Gates",
  description: "A gate requiring 7 attestations before a Kotoba planning cell may emit a put-record plan.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    requiredAttestationCount: int(),
    currentAttestationCount: int(),
    isGateOpen: bool(),
    lastVerifiedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaPlanningCell = defineObject({
  apiName: "KotobaPlanningCell",
  displayName: "Kotoba Planning Cell",
  pluralDisplayName: "Kotoba Planning Cells",
  description: "A pure-computational cell within the murakumo.kotoba boundary that emits an :mst/put-record plan without performing effects.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cellIndex: int(),
    emitsPutRecord: bool(),
    isPure: bool(),
    planOutputType: str(),
    lastEvaluatedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStorageProfile = defineObject({
  apiName: "StorageProfile",
  displayName: "Storage Profile",
  pluralDisplayName: "Storage Profiles",
  description: "The storage-profile.edn declaration specifying the kotoba local-agent kagi-chunks storage backend.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    profileName: str(),
    chunkSizeBytes: int(),
    isLocalAgent: bool(),
    syncedAt: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkActorIdentityDeclaresManifest = defineLink({
  apiName: "actorIdentityDeclaresManifest",
  one: {
    object: objActorIdentity,
    metadata: {
      apiName: "declaredManifests",
      displayName: "declaredManifests",
      pluralDisplayName: "declaredManifests",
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

export const linkManifestGatesCell = defineLink({
  apiName: "manifestGatesCell",
  one: {
    object: objPipelineManifest,
    metadata: {
      apiName: "gatedCells",
      displayName: "gatedCells",
      pluralDisplayName: "gatedCells",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotobaPlanningCell,
    metadata: {
      apiName: "gatingManifest",
      displayName: "gatingManifest",
      pluralDisplayName: "gatingManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCellRequiresAttestation = defineLink({
  apiName: "cellRequiresAttestation",
  one: {
    object: objKotobaPlanningCell,
    metadata: {
      apiName: "requiredGates",
      displayName: "requiredGates",
      pluralDisplayName: "requiredGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAttestationGate,
    metadata: {
      apiName: "gatingCell",
      displayName: "gatingCell",
      pluralDisplayName: "gatingCell",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkManifestPinsDependency = defineLink({
  apiName: "manifestPinsDependency",
  one: {
    object: objPipelineManifest,
    metadata: {
      apiName: "pinnedFloors",
      displayName: "pinnedFloors",
      pluralDisplayName: "pinnedFloors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDependencyFloor,
    metadata: {
      apiName: "pinningManifest",
      displayName: "pinningManifest",
      pluralDisplayName: "pinningManifest",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIdentityUsesStorage = defineLink({
  apiName: "identityUsesStorage",
  one: {
    object: objActorIdentity,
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
      apiName: "usingIdentity",
      displayName: "usingIdentity",
      pluralDisplayName: "usingIdentity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "vesselActorOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "vesselActorOntologyGovernedRecords",
      displayName: "vesselActorOntologyGovernedRecords",
      pluralDisplayName: "vesselActorOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorIdentity,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "vesselActorOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "vesselActorOntologyDomainItems",
      displayName: "vesselActorOntologyDomainItems",
      pluralDisplayName: "vesselActorOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objActorIdentity,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionResolveActorIdentity = defineCreateObjectAction({
  objectType: objActorIdentity,
  apiName: "resolve-actor-identity",
  displayName: "Resolve Actor Identity",
  description: "Resolves and validates the did:web identity document, confirming PDS and AppView endpoint reachability.",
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
  description: "Verifies that the manifest declares exactly 16 pipelines (12 xrpc, 2 cron, 2 subscribeRepos) and 7 sub-actors.",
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

export const actionPinDependencyFloor = defineCreateObjectAction({
  objectType: objDependencyFloor,
  apiName: "pin-dependency-floor",
  displayName: "Pin Dependency Floor",
  description: "Pins an explicit git SHA or version tag as a dependency floor to prevent silent version drift.",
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

export const actionVerifyAttestationChain = defineCreateObjectAction({
  objectType: objAttestationGate,
  apiName: "verify-attestation-chain",
  displayName: "Verify Attestation Chain",
  description: "Walks the full attestation chain and confirms all 7 required attestations are satisfied.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    requiredAttestationCount: reqInt(),
    currentAttestationCount: reqInt(),
    isGateOpen: reqBool(),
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
  description: "Runs a static analysis pass to confirm the cell is pure — no effects, only plan emission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cellIndex: reqInt(),
    emitsPutRecord: reqBool(),
    isPure: reqBool(),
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
  description: "Synchronizes the storage-profile.edn declaration with the active local-agent kagi-chunks backend.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    profileName: reqStr(),
    chunkSizeBytes: reqInt(),
    isLocalAgent: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
