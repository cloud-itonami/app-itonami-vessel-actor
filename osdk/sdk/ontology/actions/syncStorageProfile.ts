import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace syncStorageProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isAppendOnly: {
      displayName: 'IsAppendOnly';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    kotobaseHead: {
      displayName: 'KotobaseHead';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    lastSyncedAt: {
      displayName: 'LastSyncedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    profileKind: {
      displayName: 'ProfileKind';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    usesLocalDataScript: {
      displayName: 'UsesLocalDataScript';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Synchronizes the kotobase head reference and confirms append-only integrity, updating lastSyncedAt.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAppendOnly: ActionParam.PrimitiveType<'boolean'>;

    readonly kotobaseHead?: ActionParam.PrimitiveType<'string'> | null;

    readonly lastSyncedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly profileKind: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly usesLocalDataScript: ActionParam.PrimitiveType<'boolean'>;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Synchronizes the kotobase head reference and confirms append-only integrity, updating lastSyncedAt.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: syncStorageProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<syncStorageProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Synchronizes the kotobase head reference and confirms append-only integrity, updating lastSyncedAt.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isAppendOnly
 * @param {ActionParam.PrimitiveType<"string">} [kotobaseHead]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastSyncedAt]
 * @param {ActionParam.PrimitiveType<"string">} profileKind
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"boolean">} usesLocalDataScript
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface syncStorageProfile extends ActionDefinition<syncStorageProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'syncStorageProfile';
    description: 'Synchronizes the kotobase head reference and confirms append-only integrity, updating lastSyncedAt.';
    displayName: 'Sync Storage Profile';
    modifiedEntities: {
      StorageProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: syncStorageProfile.ParamsDefinition;
    rid: 'ri.action.sync-storage-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'sync-storage-profile';

    signatures: syncStorageProfile.Signatures;
  };
  apiName: 'syncStorageProfile';
  type: 'action';
  unsanitizedApiName: 'sync-storage-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const syncStorageProfile: syncStorageProfile = {
  apiName: 'syncStorageProfile',
  type: 'action',
  unsanitizedApiName: 'sync-storage-profile',
  osdkMetadata: $osdkMetadata,
};
