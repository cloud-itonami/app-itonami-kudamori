import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordEffluentHandoff {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effluentVolumeLitres: {
      displayName: 'EffluentVolumeLitres';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    handoffId: {
      displayName: 'HandoffId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    handoffTimestamp: {
      displayName: 'HandoffTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    isApproved: {
      displayName: 'IsApproved';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    phLevel: {
      displayName: 'PhLevel';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    solidContentPct: {
      displayName: 'SolidContentPct';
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
   * Logs the transfer of cleaning effluent from kudamori to the mizuho wastewater treatment system, capturing volume, pH, and solid content metrics.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effluentVolumeLitres: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly handoffId: ActionParam.PrimitiveType<'string'>;

    readonly handoffTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly isApproved?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly phLevel?: ActionParam.PrimitiveType<'double'> | null;

    readonly solidContentPct: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Logs the transfer of cleaning effluent from kudamori to the mizuho wastewater treatment system, capturing volume, pH, and solid content metrics.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordEffluentHandoff.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordEffluentHandoff.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Logs the transfer of cleaning effluent from kudamori to the mizuho wastewater treatment system, capturing volume, pH, and solid content metrics.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} effluentVolumeLitres
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} handoffId
 * @param {ActionParam.PrimitiveType<"timestamp">} [handoffTimestamp]
 * @param {ActionParam.PrimitiveType<"boolean">} [isApproved]
 * @param {ActionParam.PrimitiveType<"double">} [phLevel]
 * @param {ActionParam.PrimitiveType<"double">} solidContentPct
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordEffluentHandoff extends ActionDefinition<recordEffluentHandoff.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordEffluentHandoff';
    description: 'Logs the transfer of cleaning effluent from kudamori to the mizuho wastewater treatment system, capturing volume, pH, and solid content metrics.';
    displayName: 'Record Effluent Handoff';
    modifiedEntities: {
      EffluentHandoff: {
        created: true;
        modified: false;
      };
    };
    parameters: recordEffluentHandoff.ParamsDefinition;
    rid: 'ri.action.record-effluent-handoff';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-effluent-handoff';

    signatures: recordEffluentHandoff.Signatures;
  };
  apiName: 'recordEffluentHandoff';
  type: 'action';
  unsanitizedApiName: 'record-effluent-handoff';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordEffluentHandoff: recordEffluentHandoff = {
  apiName: 'recordEffluentHandoff',
  type: 'action',
  unsanitizedApiName: 'record-effluent-handoff',
  osdkMetadata: $osdkMetadata,
};
