import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace stageItineraryForConfirmation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    destinationCode: {
      displayName: 'DestinationCode';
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
    originCode: {
      displayName: 'OriginCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    roboticsAssisted: {
      displayName: 'RoboticsAssisted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    segmentCount: {
      displayName: 'SegmentCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    stagedAt: {
      displayName: 'StagedAt';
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
   * Marks an itinerary record as staged for booking confirmation, triggering robotics-assisted validation of segments.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly destinationCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly originCode: ActionParam.PrimitiveType<'string'>;

    readonly roboticsAssisted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly segmentCount: ActionParam.PrimitiveType<'integer'>;

    readonly stagedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks an itinerary record as staged for booking confirmation, triggering robotics-assisted validation of segments.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: stageItineraryForConfirmation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<stageItineraryForConfirmation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks an itinerary record as staged for booking confirmation, triggering robotics-assisted validation of segments.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} destinationCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} originCode
 * @param {ActionParam.PrimitiveType<"boolean">} [roboticsAssisted]
 * @param {ActionParam.PrimitiveType<"integer">} segmentCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [stagedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface stageItineraryForConfirmation extends ActionDefinition<stageItineraryForConfirmation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'stageItineraryForConfirmation';
    description: 'Marks an itinerary record as staged for booking confirmation, triggering robotics-assisted validation of segments.';
    displayName: 'Stage Itinerary for Confirmation';
    modifiedEntities: {
      ItineraryRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: stageItineraryForConfirmation.ParamsDefinition;
    rid: 'ri.action.stage-itinerary-for-confirmation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'stage-itinerary-for-confirmation';

    signatures: stageItineraryForConfirmation.Signatures;
  };
  apiName: 'stageItineraryForConfirmation';
  type: 'action';
  unsanitizedApiName: 'stage-itinerary-for-confirmation';
  osdkMetadata: typeof $osdkMetadata;
}

export const stageItineraryForConfirmation: stageItineraryForConfirmation = {
  apiName: 'stageItineraryForConfirmation',
  type: 'action',
  unsanitizedApiName: 'stage-itinerary-for-confirmation',
  osdkMetadata: $osdkMetadata,
};
