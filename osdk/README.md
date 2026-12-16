<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-kudamori — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-kudamori-v1`
- **Display Name**: Kudamori Pipe-Cleaning Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kudamoriPipeCleaningToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kudamoriPipeCleaningToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `PipeSegment` (PK: `entityId`) — A discrete section of the sewer or confined-space pipe network eligible for robotic cleaning.
- `AtmosphereReading` (PK: `entityId`) — A sensor-captured atmospheric measurement taken inside a pipe segment prior to entry.
- `PipeCrawler` (PK: `entityId`) — An electric, teleoperable in-pipe crawler robot used for navigation and hydro-jetting.
- `PipeInspection` (PK: `entityId`) — A recorded inspection pass of a pipe segment, including visual and sensor data.
- `CleaningCampaign` (PK: `entityId`) — A hydro-jetting campaign targeting one or more pipe segments for blockage removal.
- `EffluentHandoff` (PK: `entityId`) — A record documenting the transfer of captured effluent from the cleaning operation to the wastewater treatment system.
