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
    batteryLevelPercent: {
      displayName: 'BatteryLevelPercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    isDeployed: {
      displayName: 'IsDeployed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    jetPressureBar: {
      displayName: 'JetPressureBar';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    lastMaintenanceAt: {
      displayName: 'LastMaintenanceAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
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
   * Dispatches a crawler unit to a target pipe segment for cleaning operations.
   */
  export interface Params {
    readonly batteryLevelPercent: ActionParam.PrimitiveType<'double'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly crawlerId: ActionParam.PrimitiveType<'string'>;

    readonly crawlerModel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeployed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly jetPressureBar?: ActionParam.PrimitiveType<'double'> | null;

    readonly lastMaintenanceAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Dispatches a crawler unit to a target pipe segment for cleaning operations.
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
 * Dispatches a crawler unit to a target pipe segment for cleaning operations.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} batteryLevelPercent
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"string">} crawlerId
 * @param {ActionParam.PrimitiveType<"string">} crawlerModel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeployed]
 * @param {ActionParam.PrimitiveType<"double">} [jetPressureBar]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastMaintenanceAt]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface dispatchCrawlerUnit extends ActionDefinition<dispatchCrawlerUnit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'dispatchCrawlerUnit';
    description: 'Dispatches a crawler unit to a target pipe segment for cleaning operations.';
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
