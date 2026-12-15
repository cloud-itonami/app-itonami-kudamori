import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace dispatchCrawlerUnit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batteryLevelPct: {
      displayName: 'BatteryLevelPct';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    crawlerId: {
      displayName: 'CrawlerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    crawlerModel: {
      displayName: 'CrawlerModel';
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
    isOperational: {
      displayName: 'IsOperational';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastMaintenanceTs: {
      displayName: 'LastMaintenanceTs';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    tankWaterLitres: {
      displayName: 'TankWaterLitres';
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
   * Assigns a pipe crawler to a cleaning campaign, verifying battery level, water tank capacity, and operational status before dispatch.
   */
  export interface Params {
    readonly batteryLevelPct: ActionParam.PrimitiveType<'double'>;

    readonly crawlerId: ActionParam.PrimitiveType<'string'>;

    readonly crawlerModel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isOperational?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastMaintenanceTs?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly tankWaterLitres?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Assigns a pipe crawler to a cleaning campaign, verifying battery level, water tank capacity, and operational status before dispatch.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: dispatchCrawlerUnit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<dispatchCrawlerUnit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Assigns a pipe crawler to a cleaning campaign, verifying battery level, water tank capacity, and operational status before dispatch.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} batteryLevelPct
 * @param {ActionParam.PrimitiveType<"string">} crawlerId
 * @param {ActionParam.PrimitiveType<"string">} crawlerModel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isOperational]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastMaintenanceTs]
 * @param {ActionParam.PrimitiveType<"double">} [tankWaterLitres]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchCrawlerUnit extends ActionDefinition<dispatchCrawlerUnit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchCrawlerUnit';
    description: 'Assigns a pipe crawler to a cleaning campaign, verifying battery level, water tank capacity, and operational status before dispatch.';
    displayName: 'Dispatch Crawler Unit';
    modifiedEntities: {
      PipeCrawler: {
        created: true;
        modified: false;
      };
    };
    parameters: dispatchCrawlerUnit.ParamsDefinition;
    rid: 'ri.action.dispatch-crawler-unit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'dispatch-crawler-unit';

    signatures: dispatchCrawlerUnit.Signatures;
  };
  apiName: 'dispatchCrawlerUnit';
  type: 'action';
  unsanitizedApiName: 'dispatch-crawler-unit';
  osdkMetadata: typeof $osdkMetadata;
}

export const dispatchCrawlerUnit: dispatchCrawlerUnit = {
  apiName: 'dispatchCrawlerUnit',
  type: 'action',
  unsanitizedApiName: 'dispatch-crawler-unit',
  osdkMetadata: $osdkMetadata,
};
