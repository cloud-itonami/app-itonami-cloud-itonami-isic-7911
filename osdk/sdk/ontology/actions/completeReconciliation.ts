import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeReconciliation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disputed: {
      displayName: 'Disputed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    reconciledAt: {
      displayName: 'ReconciledAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    settledAmount: {
      displayName: 'SettledAmount';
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
    varianceAmount: {
      displayName: 'VarianceAmount';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
  };

  /**
   * Finalizes a reconciliation record by comparing the settled amount against the recomputed settlement proposal and recording any variance.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disputed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly reconciledAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly settledAmount: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly varianceAmount: ActionParam.PrimitiveType<'double'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Finalizes a reconciliation record by comparing the settled amount against the recomputed settlement proposal and recording any variance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeReconciliation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeReconciliation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Finalizes a reconciliation record by comparing the settled amount against the recomputed settlement proposal and recording any variance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} [disputed]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} reconciledAt
 * @param {ActionParam.PrimitiveType<"double">} settledAmount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} varianceAmount
 */
export interface completeReconciliation extends ActionDefinition<completeReconciliation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeReconciliation';
    description: 'Finalizes a reconciliation record by comparing the settled amount against the recomputed settlement proposal and recording any variance.';
    displayName: 'Complete Reconciliation';
    modifiedEntities: {
      ReconciliationRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: completeReconciliation.ParamsDefinition;
    rid: 'ri.action.complete-reconciliation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-reconciliation';

    signatures: completeReconciliation.Signatures;
  };
  apiName: 'completeReconciliation';
  type: 'action';
  unsanitizedApiName: 'complete-reconciliation';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeReconciliation: completeReconciliation = {
  apiName: 'completeReconciliation',
  type: 'action',
  unsanitizedApiName: 'complete-reconciliation',
  osdkMetadata: $osdkMetadata,
};
