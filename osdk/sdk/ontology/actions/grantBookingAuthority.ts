import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace grantBookingAuthority {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    agentId: {
      displayName: 'AgentId';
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
    grantedAt: {
      displayName: 'GrantedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    revoked: {
      displayName: 'Revoked';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scopeLevel: {
      displayName: 'ScopeLevel';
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
   * Creates a new booking authority grant linking a qualified agent to a traveler profile with a defined scope level.
   */
  export interface Params {
    readonly agentId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly revoked?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scopeLevel: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new booking authority grant linking a qualified agent to a traveler profile with a defined scope level.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: grantBookingAuthority.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<grantBookingAuthority.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new booking authority grant linking a qualified agent to a traveler profile with a defined scope level.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} agentId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} grantedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [revoked]
 * @param {ActionParam.PrimitiveType<"string">} scopeLevel
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface grantBookingAuthority extends ActionDefinition<grantBookingAuthority.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'grantBookingAuthority';
    description: 'Creates a new booking authority grant linking a qualified agent to a traveler profile with a defined scope level.';
    displayName: 'Grant Booking Authority';
    modifiedEntities: {
      BookingAuthorityGrant: {
        created: true;
        modified: false;
      };
    };
    parameters: grantBookingAuthority.ParamsDefinition;
    rid: 'ri.action.grant-booking-authority';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'grant-booking-authority';

    signatures: grantBookingAuthority.Signatures;
  };
  apiName: 'grantBookingAuthority';
  type: 'action';
  unsanitizedApiName: 'grant-booking-authority';
  osdkMetadata: typeof $osdkMetadata;
}

export const grantBookingAuthority: grantBookingAuthority = {
  apiName: 'grantBookingAuthority',
  type: 'action',
  unsanitizedApiName: 'grant-booking-authority',
  osdkMetadata: $osdkMetadata,
};
