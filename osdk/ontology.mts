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

export const objPipeSegment = defineObject({
  apiName: "PipeSegment",
  displayName: "Pipe Segment",
  pluralDisplayName: "Pipe Segments",
  description: "A discrete section of the sewer or confined-space pipe network eligible for robotic cleaning.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    segmentId: str(),
    pipeDiameterMm: int(),
    pipeLengthM: dbl(),
    pipeMaterial: str(),
    blockageSeverity: str(),
    lastInspectionAt: ts(),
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

export const objAtmosphereReading = defineObject({
  apiName: "AtmosphereReading",
  displayName: "Atmosphere Reading",
  pluralDisplayName: "Atmosphere Readings",
  description: "A sensor-captured atmospheric measurement taken inside a pipe segment prior to entry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    readingId: str(),
    oxygenPercent: dbl(),
    hydrogenSulfidePpm: dbl(),
    methanePercent: dbl(),
    carbonMonoxidePpm: dbl(),
    isEntryPermitted: bool(),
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

export const objPipeCrawler = defineObject({
  apiName: "PipeCrawler",
  displayName: "Pipe Crawler Unit",
  pluralDisplayName: "Pipe Crawler Units",
  description: "An electric, teleoperable in-pipe crawler robot used for navigation and hydro-jetting.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crawlerId: str(),
    crawlerModel: str(),
    batteryLevelPercent: dbl(),
    jetPressureBar: dbl(),
    isDeployed: bool(),
    lastMaintenanceAt: ts(),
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

export const objPipeInspection = defineObject({
  apiName: "PipeInspection",
  displayName: "Pipe Inspection Pass",
  pluralDisplayName: "Pipe Inspection Passes",
  description: "A recorded inspection pass of a pipe segment, including visual and sensor data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionId: str(),
    inspectionResult: str(),
    defectCount: int(),
    inspectionNotes: str(),
    inspectedAt: ts(),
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

export const objCleaningCampaign = defineObject({
  apiName: "CleaningCampaign",
  displayName: "Cleaning Campaign",
  pluralDisplayName: "Cleaning Campaigns",
  description: "A hydro-jetting campaign targeting one or more pipe segments for blockage removal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignId: str(),
    campaignStatus: str(),
    targetPressureBar: dbl(),
    plannedDurationMin: int(),
    startedAt: ts(),
    completedAt: ts(),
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

export const objEffluentHandoff = defineObject({
  apiName: "EffluentHandoff",
  displayName: "Effluent Handoff Record",
  pluralDisplayName: "Effluent Handoff Records",
  description: "A record documenting the transfer of captured effluent from the cleaning operation to the wastewater treatment system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    handoffId: str(),
    effluentVolumeLitres: dbl(),
    handoffDestination: str(),
    isHandoffComplete: bool(),
    handedOffAt: ts(),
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

export const linkSegmentHasAtmosphereReading = defineLink({
  apiName: "segmentHasAtmosphereReading",
  one: {
    object: objPipeSegment,
    metadata: {
      apiName: "atmosphereReadings",
      displayName: "atmosphereReadings",
      pluralDisplayName: "atmosphereReadings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAtmosphereReading,
    metadata: {
      apiName: "pipeSegment",
      displayName: "pipeSegment",
      pluralDisplayName: "pipeSegment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSegmentHasInspection = defineLink({
  apiName: "segmentHasInspection",
  one: {
    object: objPipeSegment,
    metadata: {
      apiName: "inspectionPasses",
      displayName: "inspectionPasses",
      pluralDisplayName: "inspectionPasses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPipeInspection,
    metadata: {
      apiName: "pipeSegment",
      displayName: "pipeSegment",
      pluralDisplayName: "pipeSegment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrawlerDeployedOnSegment = defineLink({
  apiName: "crawlerDeployedOnSegment",
  one: {
    object: objPipeCrawler,
    metadata: {
      apiName: "deployedSegments",
      displayName: "deployedSegments",
      pluralDisplayName: "deployedSegments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPipeSegment,
    metadata: {
      apiName: "crawlerUnits",
      displayName: "crawlerUnits",
      pluralDisplayName: "crawlerUnits",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignTargetsSegment = defineLink({
  apiName: "campaignTargetsSegment",
  one: {
    object: objCleaningCampaign,
    metadata: {
      apiName: "targetedSegments",
      displayName: "targetedSegments",
      pluralDisplayName: "targetedSegments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPipeSegment,
    metadata: {
      apiName: "cleaningCampaigns",
      displayName: "cleaningCampaigns",
      pluralDisplayName: "cleaningCampaigns",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCampaignProducesHandoff = defineLink({
  apiName: "campaignProducesHandoff",
  one: {
    object: objCleaningCampaign,
    metadata: {
      apiName: "effluentHandoffs",
      displayName: "effluentHandoffs",
      pluralDisplayName: "effluentHandoffs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEffluentHandoff,
    metadata: {
      apiName: "cleaningCampaign",
      displayName: "cleaningCampaign",
      pluralDisplayName: "cleaningCampaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "kudamoriPipeCleaningToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "kudamoriPipeCleaningGovernedRecords",
      displayName: "kudamoriPipeCleaningGovernedRecords",
      pluralDisplayName: "kudamoriPipeCleaningGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPipeSegment,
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
  apiName: "kudamoriPipeCleaningToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "kudamoriPipeCleaningDomainItems",
      displayName: "kudamoriPipeCleaningDomainItems",
      pluralDisplayName: "kudamoriPipeCleaningDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPipeSegment,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionApproveAtmosphereEntry = defineCreateObjectAction({
  objectType: objAtmosphereReading,
  apiName: "approve-atmosphere-entry",
  displayName: "Approve Atmosphere Entry",
  description: "Approves an atmosphere reading for pipe entry when all gas thresholds are within safe limits.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    readingId: reqStr(),
    oxygenPercent: reqDbl(),
    hydrogenSulfidePpm: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteInspectionPass = defineCreateObjectAction({
  objectType: objPipeInspection,
  apiName: "complete-inspection-pass",
  displayName: "Complete Inspection Pass",
  description: "Marks an inspection pass as completed and records the final result and defect count.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionId: reqStr(),
    inspectionResult: reqStr(),
    defectCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDispatchCrawlerUnit = defineCreateObjectAction({
  objectType: objPipeCrawler,
  apiName: "dispatch-crawler-unit",
  displayName: "Dispatch Crawler Unit",
  description: "Dispatches a crawler unit to a target pipe segment for cleaning operations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crawlerId: reqStr(),
    crawlerModel: reqStr(),
    batteryLevelPercent: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLaunchJettingCampaign = defineCreateObjectAction({
  objectType: objCleaningCampaign,
  apiName: "launch-jetting-campaign",
  displayName: "Launch Jetting Campaign",
  description: "Initiates a hydro-jetting campaign against targeted pipe segments.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    campaignId: reqStr(),
    campaignStatus: reqStr(),
    targetPressureBar: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordEffluentHandoff = defineCreateObjectAction({
  objectType: objEffluentHandoff,
  apiName: "record-effluent-handoff",
  displayName: "Record Effluent Handoff",
  description: "Records the transfer of captured effluent to the wastewater treatment destination.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    handoffId: reqStr(),
    effluentVolumeLitres: reqDbl(),
    handoffDestination: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
