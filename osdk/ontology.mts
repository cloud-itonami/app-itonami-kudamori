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
  description: "Common governed interface for cloud-itonami/app-itonami-kudamori under ADR-2608130100 and ADR-0093.",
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

export const objPipeSegment = defineObject({
  apiName: "PipeSegment",
  displayName: "Pipe Segment",
  pluralDisplayName: "Pipe Segments",
  description: "A discrete section of the sewer or confined-space pipe network that the kudamori crawler can navigate and clean.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    segmentId: str(),
    pipeDiameterMm: int(),
    pipeLengthM: dbl(),
    pipeMaterial: str(),
    pipeDepthM: dbl(),
    lastInspectionTs: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAtmosphereReading = defineObject({
  apiName: "AtmosphereReading",
  displayName: "Atmosphere Reading",
  pluralDisplayName: "Atmosphere Readings",
  description: "A sensor-captured atmospheric measurement taken inside a pipe segment prior to or during crawler entry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    readingId: str(),
    oxygenPpm: dbl(),
    hydrogenSulfidePpm: dbl(),
    methanePpm: dbl(),
    carbonMonoxidePpm: dbl(),
    temperatureCelsius: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCleaningCampaign = defineObject({
  apiName: "CleaningCampaign",
  displayName: "Cleaning Campaign",
  pluralDisplayName: "Cleaning Campaigns",
  description: "A planned or in-progress hydro-jetting campaign targeting one or more pipe segments for blockage removal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    campaignId: str(),
    campaignStatus: str(),
    targetPressureBar: dbl(),
    nozzleDiameterMm: int(),
    plannedDurationMin: int(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPipeCrawler = defineObject({
  apiName: "PipeCrawler",
  displayName: "Pipe Crawler Unit",
  pluralDisplayName: "Pipe Crawler Units",
  description: "An electric, tazuna-teleoperable in-pipe crawler robot used for navigation and hydro-jetting operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crawlerId: str(),
    crawlerModel: str(),
    batteryLevelPct: dbl(),
    tankWaterLitres: dbl(),
    isOperational: bool(),
    lastMaintenanceTs: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEffluentHandoff = defineObject({
  apiName: "EffluentHandoff",
  displayName: "Effluent Handoff Record",
  pluralDisplayName: "Effluent Handoff Records",
  description: "A record documenting the transfer of cleaning effluent from kudamori back to the mizuho wastewater treatment system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    handoffId: str(),
    effluentVolumeLitres: dbl(),
    solidContentPct: dbl(),
    phLevel: dbl(),
    handoffTimestamp: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPipeInspection = defineObject({
  apiName: "PipeInspection",
  displayName: "Pipe Inspection",
  pluralDisplayName: "Pipe Inspections",
  description: "An inspection pass through a pipe segment to assess blockage, structural integrity, and cleaning readiness.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    inspectionId: str(),
    blockageSeverity: str(),
    structuralIntegrityScore: dbl(),
    inspectionDurationMin: int(),
    inspectionTimestamp: ts(),
    requiresJetting: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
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
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCrawlerExecutesCampaign = defineLink({
  apiName: "crawlerExecutesCampaign",
  one: {
    object: objPipeCrawler,
    metadata: {
      apiName: "executedCampaigns",
      displayName: "executedCampaigns",
      pluralDisplayName: "executedCampaigns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCleaningCampaign,
    metadata: {
      apiName: "crawler",
      displayName: "crawler",
      pluralDisplayName: "crawler",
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
      apiName: "campaign",
      displayName: "campaign",
      pluralDisplayName: "campaign",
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
      apiName: "inspections",
      displayName: "inspections",
      pluralDisplayName: "inspections",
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

export const actionApproveAtmosphereEntry = defineCreateObjectAction({
  objectType: objAtmosphereReading,
  apiName: "approve-atmosphere-entry",
  displayName: "Approve Atmosphere Entry",
  description: "Evaluates the atmosphere reading against safety thresholds and sets isEntryApproved to true if all gas levels are within safe limits, enabling crawler entry into the pipe segment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    readingId: reqStr(),
    oxygenPpm: reqDbl(),
    hydrogenSulfidePpm: reqDbl(),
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
  description: "Creates a new cleaning campaign targeting specified pipe segments, setting campaignStatus to active and recording the startedAt timestamp.",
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

export const actionCompleteInspectionPass = defineCreateObjectAction({
  objectType: objPipeInspection,
  apiName: "complete-inspection-pass",
  displayName: "Complete Inspection Pass",
  description: "Finalizes an inspection by recording blockage severity, structural integrity score, and determining whether hydro-jetting is required.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    inspectionId: reqStr(),
    blockageSeverity: reqStr(),
    structuralIntegrityScore: reqDbl(),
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
  description: "Logs the transfer of cleaning effluent from kudamori to the mizuho wastewater treatment system, capturing volume, pH, and solid content metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    handoffId: reqStr(),
    effluentVolumeLitres: reqDbl(),
    solidContentPct: reqDbl(),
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
  description: "Assigns a pipe crawler to a cleaning campaign, verifying battery level, water tank capacity, and operational status before dispatch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crawlerId: reqStr(),
    crawlerModel: reqStr(),
    batteryLevelPct: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
