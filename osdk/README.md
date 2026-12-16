<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-vessel-actor — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-vessel-actor-v1`
- **Display Name**: Vessel Actor Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `vesselActorOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `vesselActorOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ActorIdentity` (PK: `entityId`) — The DID-based identity document that anchors the vessel-actor as a governed declaration entity, not a running service.
- `PipelineManifest` (PK: `entityId`) — The actor-manifest.jsonld declaration of 16 pipelines (xrpc, cron, subscribeRepos) and 7 path-based sub-actors.
- `DependencyFloor` (PK: `entityId`) — An explicit pinned dependency floor in deps.edn that prevents silent version drift from sibling repositories.
- `AttestationGate` (PK: `entityId`) — A gate requiring 7 attestations before a Kotoba planning cell may emit a put-record plan.
- `KotobaPlanningCell` (PK: `entityId`) — A pure-computational cell within the murakumo.kotoba boundary that emits an :mst/put-record plan without performing effects.
- `StorageProfile` (PK: `entityId`) — The storage-profile.edn declaration specifying the kotoba local-agent kagi-chunks storage backend.
