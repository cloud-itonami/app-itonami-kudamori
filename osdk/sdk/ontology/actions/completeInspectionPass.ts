import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeInspectionPass {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    blockageSeverity: {
      displayName: 'BlockageSeverity';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    inspectionDurationMin: {
      displayName: 'InspectionDurationMin';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    inspectionId: {
      displayName: 'InspectionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    inspectionTimestamp: {
      displayName: 'InspectionTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    requiresJetting: {
      displayName: 'RequiresJetting';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    structuralIntegrityScore: {
      displayName: 'StructuralIntegrityScore';
      multiplicity: false;
      nullable: false;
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
   * Finalizes an inspection by recording blockage severity, structural integrity score, and determining whether hydro-jetting is required.
   */
  export interface Params {
    readonly blockageSeverity: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly inspectionDurationMin?: ActionParam.PrimitiveType<'integer'> | null;

    readonly inspectionId: ActionParam.PrimitiveType<'string'>;

    readonly inspectionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly requiresJetting?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly structuralIntegrityScore: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes an inspection by recording blockage severity, structural integrity score, and determining whether hydro-jetting is required.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeInspectionPass.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeInspectionPass.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes an inspection by recording blockage severity, structural integrity score, and determining whether hydro-jetting is required.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} blockageSeverity
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [inspectionDurationMin]
 * @param {ActionParam.PrimitiveType<"string">} inspectionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [inspectionTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresJetting]
 * @param {ActionParam.PrimitiveType<"double">} structuralIntegrityScore
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeInspectionPass extends ActionDefinition<completeInspectionPass.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeInspectionPass';
    description: 'Finalizes an inspection by recording blockage severity, structural integrity score, and determining whether hydro-jetting is required.';
    displayName: 'Complete Inspection Pass';
    modifiedEntities: {
      PipeInspection: {
        created: true;
        modified: false;
      };
    };
    parameters: completeInspectionPass.ParamsDefinition;
    rid: 'ri.action.complete-inspection-pass';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-inspection-pass';

    signatures: completeInspectionPass.Signatures;
  };
  apiName: 'completeInspectionPass';
  type: 'action';
  unsanitizedApiName: 'complete-inspection-pass';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeInspectionPass: completeInspectionPass = {
  apiName: 'completeInspectionPass',
  type: 'action',
  unsanitizedApiName: 'complete-inspection-pass',
  osdkMetadata: $osdkMetadata,
};
