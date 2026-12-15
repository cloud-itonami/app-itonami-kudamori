import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AtmosphereReading } from './AtmosphereReading.js';
import type { CleaningCampaign } from './CleaningCampaign.js';
import type { PipeInspection } from './PipeInspection.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PipeSegment {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastInspectionTs'
    | 'pipeDepthM'
    | 'pipeDiameterMm'
    | 'pipeLengthM'
    | 'pipeMaterial'
    | 'segmentId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly atmosphereReadings: AtmosphereReading.ObjectSet;
    readonly campaign: $SingleLinkAccessor<CleaningCampaign>;
    readonly inspections: PipeInspection.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastInspectionTs'
     */
    readonly lastInspectionTs: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PipeDepthM'
     */
    readonly pipeDepthM: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PipeDiameterMm'
     */
    readonly pipeDiameterMm: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PipeLengthM'
     */
    readonly pipeLengthM: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PipeMaterial'
     */
    readonly pipeMaterial: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SegmentId'
     */
    readonly segmentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PipeSegment, PipeSegment.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PipeSegment.Props = keyof PipeSegment.Props,
  > = $Osdk.Instance<PipeSegment, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PipeSegment.Props = keyof PipeSegment.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PipeSegment extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PipeSegment';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PipeSegment.ObjectSet;
    props: PipeSegment.Props;
    linksType: PipeSegment.Links;
    strictProps: PipeSegment.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PipeSegment';
    description: 'A discrete section of the sewer or confined-space pipe network that the kudamori crawler can navigate and clean.';
    displayName: 'Pipe Segment';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      atmosphereReadings: $ObjectMetadata.Link<AtmosphereReading, true>;
      campaign: $ObjectMetadata.Link<CleaningCampaign, false>;
      inspections: $ObjectMetadata.Link<PipeInspection, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastInspectionTs'
       */
      lastInspectionTs: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PipeDepthM'
       */
      pipeDepthM: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PipeDiameterMm'
       */
      pipeDiameterMm: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PipeLengthM'
       */
      pipeLengthM: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PipeMaterial'
       */
      pipeMaterial: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SegmentId'
       */
      segmentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.PipeSegment';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PipeSegment = {
  type: 'object',
  apiName: 'PipeSegment',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PipeSegment',
  },
} satisfies PipeSegment & { internalDoNotUseMetadata: { rid: string } } as PipeSegment;
