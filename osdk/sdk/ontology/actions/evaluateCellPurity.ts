import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace evaluateCellPurity {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    attestationGateCount: {
      displayName: 'AttestationGateCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    cellIndex: {
      displayName: 'CellIndex';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    emitsPutRecord: {
      displayName: 'EmitsPutRecord';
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
    isPureBoundary: {
      displayName: 'IsPureBoundary';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastEvaluatedAt: {
      displayName: 'LastEvaluatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Verifies that the cell remains a pure boundary computation with no side effects and updates isPureBoundary and lastEvaluatedAt.
   */
  export interface Params {
    readonly attestationGateCount: ActionParam.PrimitiveType<'integer'>;

    readonly cellIndex: ActionParam.PrimitiveType<'integer'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly emitsPutRecord: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPureBoundary?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastEvaluatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Verifies that the cell remains a pure boundary computation with no side effects and updates isPureBoundary and lastEvaluatedAt.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: evaluateCellPurity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<evaluateCellPurity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Verifies that the cell remains a pure boundary computation with no side effects and updates isPureBoundary and lastEvaluatedAt.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} attestationGateCount
 * @param {ActionParam.PrimitiveType<"integer">} cellIndex
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} emitsPutRecord
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPureBoundary]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastEvaluatedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface evaluateCellPurity extends ActionDefinition<evaluateCellPurity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'evaluateCellPurity';
    description: 'Verifies that the cell remains a pure boundary computation with no side effects and updates isPureBoundary and lastEvaluatedAt.';
    displayName: 'Evaluate Cell Purity';
    modifiedEntities: {
      KotobaPlanningCell: {
        created: true;
        modified: false;
      };
    };
    parameters: evaluateCellPurity.ParamsDefinition;
    rid: 'ri.action.evaluate-cell-purity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'evaluate-cell-purity';

    signatures: evaluateCellPurity.Signatures;
  };
  apiName: 'evaluateCellPurity';
  type: 'action';
  unsanitizedApiName: 'evaluate-cell-purity';
  osdkMetadata: typeof $osdkMetadata;
}

export const evaluateCellPurity: evaluateCellPurity = {
  apiName: 'evaluateCellPurity',
  type: 'action',
  unsanitizedApiName: 'evaluate-cell-purity',
  osdkMetadata: $osdkMetadata,
};
