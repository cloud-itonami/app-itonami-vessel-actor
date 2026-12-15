import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace resolveActorIdentity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appViewEndpoint: {
      displayName: 'AppViewEndpoint';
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
    didValue: {
      displayName: 'DidValue';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isDeclared: {
      displayName: 'IsDeclared';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastResolvedAt: {
      displayName: 'LastResolvedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    pdsEndpoint: {
      displayName: 'PdsEndpoint';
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
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Re-resolves the DID document endpoints and updates lastResolvedAt, verifying the actor remains a declaration rather than a running service.
   */
  export interface Params {
    readonly appViewEndpoint: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly didValue: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isDeclared?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastResolvedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly pdsEndpoint: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-resolves the DID document endpoints and updates lastResolvedAt, verifying the actor remains a declaration rather than a running service.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: resolveActorIdentity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<resolveActorIdentity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-resolves the DID document endpoints and updates lastResolvedAt, verifying the actor remains a declaration rather than a running service.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} appViewEndpoint
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} didValue
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isDeclared]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastResolvedAt]
 * @param {ActionParam.PrimitiveType<"string">} pdsEndpoint
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface resolveActorIdentity extends ActionDefinition<resolveActorIdentity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'resolveActorIdentity';
    description: 'Re-resolves the DID document endpoints and updates lastResolvedAt, verifying the actor remains a declaration rather than a running service.';
    displayName: 'Resolve Actor Identity';
    modifiedEntities: {
      ActorIdentity: {
        created: true;
        modified: false;
      };
    };
    parameters: resolveActorIdentity.ParamsDefinition;
    rid: 'ri.action.resolve-actor-identity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'resolve-actor-identity';

    signatures: resolveActorIdentity.Signatures;
  };
  apiName: 'resolveActorIdentity';
  type: 'action';
  unsanitizedApiName: 'resolve-actor-identity';
  osdkMetadata: typeof $osdkMetadata;
}

export const resolveActorIdentity: resolveActorIdentity = {
  apiName: 'resolveActorIdentity',
  type: 'action',
  unsanitizedApiName: 'resolve-actor-identity',
  osdkMetadata: $osdkMetadata,
};
