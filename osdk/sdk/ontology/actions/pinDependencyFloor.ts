import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace pinDependencyFloor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    artifactId: {
      displayName: 'ArtifactId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    groupId: {
      displayName: 'GroupId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isFloorActive: {
      displayName: 'IsFloorActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pinnedAt: {
      displayName: 'PinnedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    pinnedSha: {
      displayName: 'PinnedSha';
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
   * Pins an explicit git SHA or version tag as a dependency floor to prevent silent version drift.
   */
  export interface Params {
    readonly artifactId: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly groupId: ActionParam.PrimitiveType<'string'>;

    readonly isFloorActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pinnedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly pinnedSha: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Pins an explicit git SHA or version tag as a dependency floor to prevent silent version drift.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: pinDependencyFloor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<pinDependencyFloor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Pins an explicit git SHA or version tag as a dependency floor to prevent silent version drift.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} artifactId
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} groupId
 * @param {ActionParam.PrimitiveType<"boolean">} [isFloorActive]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"timestamp">} [pinnedAt]
 * @param {ActionParam.PrimitiveType<"string">} pinnedSha
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface pinDependencyFloor extends ActionDefinition<pinDependencyFloor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'pinDependencyFloor';
    description: 'Pins an explicit git SHA or version tag as a dependency floor to prevent silent version drift.';
    displayName: 'Pin Dependency Floor';
    modifiedEntities: {
      DependencyFloor: {
        created: true;
        modified: false;
      };
    };
    parameters: pinDependencyFloor.ParamsDefinition;
    rid: 'ri.action.pin-dependency-floor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'pin-dependency-floor';

    signatures: pinDependencyFloor.Signatures;
  };
  apiName: 'pinDependencyFloor';
  type: 'action';
  unsanitizedApiName: 'pin-dependency-floor';
  osdkMetadata: typeof $osdkMetadata;
}

export const pinDependencyFloor: pinDependencyFloor = {
  apiName: 'pinDependencyFloor',
  type: 'action',
  unsanitizedApiName: 'pin-dependency-floor',
  osdkMetadata: $osdkMetadata,
};
