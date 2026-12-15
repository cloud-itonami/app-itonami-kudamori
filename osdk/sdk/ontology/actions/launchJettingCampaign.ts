import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace launchJettingCampaign {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    campaignId: {
      displayName: 'CampaignId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    campaignStatus: {
      displayName: 'CampaignStatus';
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
    nozzleDiameterMm: {
      displayName: 'NozzleDiameterMm';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    plannedDurationMin: {
      displayName: 'PlannedDurationMin';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    targetPressureBar: {
      displayName: 'TargetPressureBar';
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
   * Creates a new cleaning campaign targeting specified pipe segments, setting campaignStatus to active and recording the startedAt timestamp.
   */
  export interface Params {
    readonly campaignId: ActionParam.PrimitiveType<'string'>;

    readonly campaignStatus: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly nozzleDiameterMm?: ActionParam.PrimitiveType<'integer'> | null;

    readonly plannedDurationMin?: ActionParam.PrimitiveType<'integer'> | null;

    readonly startedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly targetPressureBar: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new cleaning campaign targeting specified pipe segments, setting campaignStatus to active and recording the startedAt timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: launchJettingCampaign.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<launchJettingCampaign.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new cleaning campaign targeting specified pipe segments, setting campaignStatus to active and recording the startedAt timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} campaignId
 * @param {ActionParam.PrimitiveType<"string">} campaignStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [nozzleDiameterMm]
 * @param {ActionParam.PrimitiveType<"integer">} [plannedDurationMin]
 * @param {ActionParam.PrimitiveType<"timestamp">} [startedAt]
 * @param {ActionParam.PrimitiveType<"double">} targetPressureBar
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface launchJettingCampaign extends ActionDefinition<launchJettingCampaign.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'launchJettingCampaign';
    description: 'Creates a new cleaning campaign targeting specified pipe segments, setting campaignStatus to active and recording the startedAt timestamp.';
    displayName: 'Launch Jetting Campaign';
    modifiedEntities: {
      CleaningCampaign: {
        created: true;
        modified: false;
      };
    };
    parameters: launchJettingCampaign.ParamsDefinition;
    rid: 'ri.action.launch-jetting-campaign';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'launch-jetting-campaign';

    signatures: launchJettingCampaign.Signatures;
  };
  apiName: 'launchJettingCampaign';
  type: 'action';
  unsanitizedApiName: 'launch-jetting-campaign';
  osdkMetadata: typeof $osdkMetadata;
}

export const launchJettingCampaign: launchJettingCampaign = {
  apiName: 'launchJettingCampaign',
  type: 'action',
  unsanitizedApiName: 'launch-jetting-campaign',
  osdkMetadata: $osdkMetadata,
};
