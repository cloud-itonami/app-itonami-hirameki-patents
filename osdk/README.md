<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hirameki-patents — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hirameki-patents-v1`
- **Display Name**: Hirameki Patents Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hiramekiPatentsToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hiramekiPatentsToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PatentRecord` (PK: `entityId`) — A bibliographic patent record harvested from public registries, containing no person-level inventor data.
- `CitationEdge` (PK: `entityId`) — A directed edge in the citation graph connecting a citing patent to a cited patent.
- `AssigneeEntity` (PK: `entityId`) — A named corporate or institutional assignee appearing in patent records.
- `JurisdictionRegion` (PK: `entityId`) — A patent jurisdiction (e.g., US, JP, EP) with aggregate statistics.
- `EpoCustodyNode` (PK: `entityId`) — A custody node in the EPO IPFS network responsible for verifying and attesting corpus integrity.
- `CorpusRelease` (PK: `entityId`) — A versioned release of the patent corpus, citable and verifiable independently of the producing code.
