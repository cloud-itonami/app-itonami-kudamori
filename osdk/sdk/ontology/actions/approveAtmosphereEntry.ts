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
    methanePpm: {
      displayName: 'MethanePpm';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    oxygenPpm: {
      displayName: 'OxygenPpm';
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
    temperatureCelsius: {
      displayName: 'TemperatureCelsius';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
   * Evaluates the atmosphere reading against safety thresholds and sets isEntryApproved to true if all gas levels are within safe limits, enabling crawler entry into the pipe segment.
   */
  export interface Params {
    readonly carbonMonoxidePpm?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly hydrogenSulfidePpm: ActionParam.PrimitiveType<'double'>;

    readonly methanePpm?: ActionParam.PrimitiveType<'double'> | null;

    readonly oxygenPpm: ActionParam.PrimitiveType<'double'>;

    readonly readingId: ActionParam.PrimitiveType<'string'>;

    readonly temperatureCelsius?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Evaluates the atmosphere reading against safety thresholds and sets isEntryApproved to true if all gas levels are within safe limits, enabling crawler entry into the pipe segment.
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
 * Evaluates the atmosphere reading against safety thresholds and sets isEntryApproved to true if all gas levels are within safe limits, enabling crawler entry into the pipe segment.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [carbonMonoxidePpm]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"double">} hydrogenSulfidePpm
 * @param {ActionParam.PrimitiveType<"double">} [methanePpm]
 * @param {ActionParam.PrimitiveType<"double">} oxygenPpm
 * @param {ActionParam.PrimitiveType<"string">} readingId
 * @param {ActionParam.PrimitiveType<"double">} [temperatureCelsius]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveAtmosphereEntry extends ActionDefinition<approveAtmosphereEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveAtmosphereEntry';
    description: 'Evaluates the atmosphere reading against safety thresholds and sets isEntryApproved to true if all gas levels are within safe limits, enabling crawler entry into the pipe segment.';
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
