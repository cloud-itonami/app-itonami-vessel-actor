import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace validatePipelineCount {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cronPipelineCount: {
      displayName: 'CronPipelineCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    manifestVersion: {
      displayName: 'ManifestVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    subActorCount: {
      displayName: 'SubActorCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    subscribeReposCount: {
      displayName: 'SubscribeReposCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    totalPipelineCount: {
      displayName: 'TotalPipelineCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    xrpcPipelineCount: {
      displayName: 'XrpcPipelineCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
  };

  /**
   * Verifies that the manifest declares exactly 16 pipelines (12 xrpc, 2 cron, 2 subscribeRepos) and 7 sub-actors.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cronPipelineCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly manifestVersion: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly subActorCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly subscribeReposCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly totalPipelineCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly xrpcPipelineCount: ActionParam.PrimitiveType<'integer'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verifies that the manifest declares exactly 16 pipelines (12 xrpc, 2 cron, 2 subscribeRepos) and 7 sub-actors.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: validatePipelineCount.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<validatePipelineCount.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verifies that the manifest declares exactly 16 pipelines (12 xrpc, 2 cron, 2 subscribeRepos) and 7 sub-actors.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [cronPipelineCount]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} manifestVersion
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"integer">} [subActorCount]
 * @param {ActionParam.PrimitiveType<"integer">} [subscribeReposCount]
 * @param {ActionParam.PrimitiveType<"integer">} totalPipelineCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"integer">} xrpcPipelineCount
 */
export interface validatePipelineCount extends ActionDefinition<validatePipelineCount.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'validatePipelineCount';
    description: 'Verifies that the manifest declares exactly 16 pipelines (12 xrpc, 2 cron, 2 subscribeRepos) and 7 sub-actors.';
    displayName: 'Validate Pipeline Count';
    modifiedEntities: {
      PipelineManifest: {
        created: true;
        modified: false;
      };
    };
    parameters: validatePipelineCount.ParamsDefinition;
    rid: 'ri.action.validate-pipeline-count';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'validate-pipeline-count';

    signatures: validatePipelineCount.Signatures;
  };
  apiName: 'validatePipelineCount';
  type: 'action';
  unsanitizedApiName: 'validate-pipeline-count';
  osdkMetadata: typeof $osdkMetadata;
}

export const validatePipelineCount: validatePipelineCount = {
  apiName: 'validatePipelineCount',
  type: 'action',
  unsanitizedApiName: 'validate-pipeline-count',
  osdkMetadata: $osdkMetadata,
};
