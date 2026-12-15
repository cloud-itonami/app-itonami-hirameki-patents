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
  description: "Common governed interface for cloud-itonami/app-itonami-hirameki-patents under ADR-2608130100 and ADR-0093.",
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

export const objPatentRecord = defineObject({
  apiName: "PatentRecord",
  displayName: "Patent Record",
  pluralDisplayName: "Patent Records",
  description: "A bibliographic patent entry harvested or curated into the hirameki corpus. Each record carries only public bibliographic metadata — no person-level inventor data (G6 invariant).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    patentNumber: str(),
    jurisdictionCode: str(),
    title: str(),
    abstractText: str(),
    filingDate: ts(),
    grantDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCitationEdge = defineObject({
  apiName: "CitationEdge",
  displayName: "Citation Edge",
  pluralDisplayName: "Citation Edges",
  description: "A directed edge in the citation graph connecting a citing patent to a cited patent. The corpus contains 2,448 such edges across 1,945 distinct cited identifiers.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    citingPatentId: str(),
    citedPatentId: str(),
    citationYear: int(),
    citationSource: str(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAssigneeEntity = defineObject({
  apiName: "AssigneeEntity",
  displayName: "Assignee Entity",
  pluralDisplayName: "Assignee Entitys",
  description: "A named corporate or institutional assignee appearing in the patent corpus. The corpus tracks 292 named assignees with a named-HHI of 0.013, ensuring no single entity dominates.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    assigneeName: str(),
    countryCode: str(),
    patentCount: int(),
    namedHhi: dbl(),
    isCorporate: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJurisdictionRegion = defineObject({
  apiName: "JurisdictionRegion",
  displayName: "Jurisdiction Region",
  pluralDisplayName: "Jurisdiction Regions",
  description: "A patent jurisdiction (issuing office or regional body) represented in the corpus. Currently 10 jurisdictions are active, down from an earlier miscount of 20.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    jurisdictionName: str(),
    patentCount: int(),
    isActive: bool(),
    lastSyncDate: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEpoCustodyNode = defineObject({
  apiName: "EpoCustodyNode",
  displayName: "EPO Custody Node",
  pluralDisplayName: "EPO Custody Nodes",
  description: "An EPO (European Patent Office) custody node in the distributed tailnet that stores, verifies, and publishes patent corpus artifacts via IPFS.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeId: str(),
    ipfsCid: str(),
    role: str(),
    lastHeartbeat: ts(),
    isLive: bool(),
    proofHash: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCorpusRelease = defineObject({
  apiName: "CorpusRelease",
  displayName: "Corpus Release",
  pluralDisplayName: "Corpus Releases",
  description: "A versioned release of the hirameki patent corpus, capturing the state of all patents, citations, and assignees at a point in time. Releases are citable, fetchable, and verifiable.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    releaseTag: str(),
    releaseDate: ts(),
    totalPatents: int(),
    totalCitationEdges: int(),
    distinctCitedIds: int(),
    frontierCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAttributedToAssignee = defineLink({
  apiName: "attributedToAssignee",
  one: {
    object: objPatentRecord,
    metadata: {
      apiName: "patents",
      displayName: "patents",
      pluralDisplayName: "patents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAssigneeEntity,
    metadata: {
      apiName: "assignee",
      displayName: "assignee",
      pluralDisplayName: "assignee",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkIssuedInJurisdiction = defineLink({
  apiName: "issuedInJurisdiction",
  one: {
    object: objPatentRecord,
    metadata: {
      apiName: "patentsViaIssuedInJurisdiction",
      displayName: "patentsViaIssuedInJurisdiction",
      pluralDisplayName: "patentsViaIssuedInJurisdiction",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJurisdictionRegion,
    metadata: {
      apiName: "jurisdiction",
      displayName: "jurisdiction",
      pluralDisplayName: "jurisdiction",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStoredOnNode = defineLink({
  apiName: "storedOnNode",
  one: {
    object: objCorpusRelease,
    metadata: {
      apiName: "releases",
      displayName: "releases",
      pluralDisplayName: "releases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEpoCustodyNode,
    metadata: {
      apiName: "node",
      displayName: "node",
      pluralDisplayName: "node",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkVerifiedByNode = defineLink({
  apiName: "verifiedByNode",
  one: {
    object: objCorpusRelease,
    metadata: {
      apiName: "verifiedReleases",
      displayName: "verifiedReleases",
      pluralDisplayName: "verifiedReleases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEpoCustodyNode,
    metadata: {
      apiName: "verifierNode",
      displayName: "verifierNode",
      pluralDisplayName: "verifierNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionHarvestPatentRecord = defineCreateObjectAction({
  objectType: objPatentRecord,
  apiName: "harvest-patent-record",
  displayName: "Harvest Patent Record",
  description: "Ingest a new patent bibliographic record from a source journal (e.g. Google Patents) into the hirameki corpus, enforcing G6 (no person-level inventor data) and G1 (release-map-only",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    patentNumber: reqStr(),
    jurisdictionCode: reqStr(),
    title: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterCitationEdge = defineCreateObjectAction({
  objectType: objCitationEdge,
  apiName: "register-citation-edge",
  displayName: "Register Citation Edge",
  description: "Create a directed citation edge between two patent records, validating that both endpoints exist and that the edge does not duplicate an existing citation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    citingPatentId: reqStr(),
    citedPatentId: reqStr(),
    citationYear: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPromoteFrontierPatent = defineCreateObjectAction({
  objectType: objPatentRecord,
  apiName: "promote-frontier-patent",
  displayName: "Promote Frontier Patent",
  description: "Harvest a previously unharvested frontier patent (cited but not yet ingested) into the corpus, updating the frontier count and triggering downstream citation graph expansion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    patentNumber: reqStr(),
    jurisdictionCode: reqStr(),
    title: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishCorpusRelease = defineCreateObjectAction({
  objectType: objCorpusRelease,
  apiName: "publish-corpus-release",
  displayName: "Publish Corpus Release",
  description: "Cut a new versioned release of the corpus, compute the manifest CID, and dispatch publication to the EPO custody tailnet nodes.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    releaseTag: reqStr(),
    releaseDate: reqTs(),
    totalPatents: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAttestCustodyNode = defineCreateObjectAction({
  objectType: objEpoCustodyNode,
  apiName: "attest-custody-node",
  displayName: "Attest Custody Node",
  description: "Record a proof-of-custody attestation for an EPO custody node, verifying its IPFS manifest hash and tailnet liveness before accepting it as a verifier.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeId: reqStr(),
    ipfsCid: reqStr(),
    role: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
