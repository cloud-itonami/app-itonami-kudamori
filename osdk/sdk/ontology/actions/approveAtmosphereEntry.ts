import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveAtmosphereEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    carbonMonoxidePpm: {
      displayName: 'CarbonMonoxidePpm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    hydrogenSulfidePpm: {
      displayName: 'HydrogenSulfidePpm';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    isEntryPermitted: {
      displayName: 'IsEntryPermitted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    methanePercent: {
      displayName: 'MethanePercent';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    oxygenPercent: {
      displayName: 'OxygenPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    readingId: {
      displayName: 'ReadingId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Approves an atmosphere reading for pipe entry when all gas thresholds are within safe limits.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly carbonMonoxidePpm?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hydrogenSulfidePpm: ActionParam.PrimitiveType<'double'>;

    readonly isEntryPermitted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly methanePercent?: ActionParam.PrimitiveType<'double'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly oxygenPercent: ActionParam.PrimitiveType<'double'>;

    readonly readingId: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Approves an atmosphere reading for pipe entry when all gas thresholds are within safe limits.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveAtmosphereEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveAtmosphereEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Approves an atmosphere reading for pipe entry when all gas thresholds are within safe limits.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"double">} [carbonMonoxidePpm]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} hydrogenSulfidePpm
 * @param {ActionParam.PrimitiveType<"boolean">} [isEntryPermitted]
 * @param {ActionParam.PrimitiveType<"double">} [methanePercent]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} oxygenPercent
 * @param {ActionParam.PrimitiveType<"string">} readingId
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveAtmosphereEntry extends ActionDefinition<approveAtmosphereEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveAtmosphereEntry';
    description: 'Approves an atmosphere reading for pipe entry when all gas thresholds are within safe limits.';
    displayName: 'Approve Atmosphere Entry';
    modifiedEntities: {
      AtmosphereReading: {
        created: true;
        modified: false;
      };
    };
    parameters: approveAtmosphereEntry.ParamsDefinition;
    rid: 'ri.action.approve-atmosphere-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-atmosphere-entry';

    signatures: approveAtmosphereEntry.Signatures;
  };
  apiName: 'approveAtmosphereEntry';
  type: 'action';
  unsanitizedApiName: 'approve-atmosphere-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveAtmosphereEntry: approveAtmosphereEntry = {
  apiName: 'approveAtmosphereEntry',
  type: 'action',
  unsanitizedApiName: 'approve-atmosphere-entry',
  osdkMetadata: $osdkMetadata,
};
