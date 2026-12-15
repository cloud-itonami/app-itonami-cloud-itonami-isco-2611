import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace escalateForApproval {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorState: {
      displayName: 'ActorState';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    confidenceScore: {
      displayName: 'ConfidenceScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    escalationCount: {
      displayName: 'EscalationCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isHeld: {
      displayName: 'IsHeld';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastTransitionAt: {
      displayName: 'LastTransitionAt';
      multiplicity: false;
      nullable: false;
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
   * Request human-in-the-loop approval when the governor policy triggers an escalation condition.
   */
  export interface Params {
    readonly actorState: ActionParam.PrimitiveType<'string'>;

    readonly confidenceScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly escalationCount: ActionParam.PrimitiveType<'integer'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isHeld?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastTransitionAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Request human-in-the-loop approval when the governor policy triggers an escalation condition.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: escalateForApproval.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<escalateForApproval.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Request human-in-the-loop approval when the governor policy triggers an escalation condition.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actorState
 * @param {ActionParam.PrimitiveType<"double">} [confidenceScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"integer">} escalationCount
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isHeld]
 * @param {ActionParam.PrimitiveType<"timestamp">} lastTransitionAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface escalateForApproval extends ActionDefinition<escalateForApproval.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'escalateForApproval';
    description: 'Request human-in-the-loop approval when the governor policy triggers an escalation condition.';
    displayName: 'Escalate for Approval';
    modifiedEntities: {
      PracticeActor: {
        created: true;
        modified: false;
      };
    };
    parameters: escalateForApproval.ParamsDefinition;
    rid: 'ri.action.escalate-for-approval';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'escalate-for-approval';

    signatures: escalateForApproval.Signatures;
  };
  apiName: 'escalateForApproval';
  type: 'action';
  unsanitizedApiName: 'escalate-for-approval';
  osdkMetadata: typeof $osdkMetadata;
}

export const escalateForApproval: escalateForApproval = {
  apiName: 'escalateForApproval',
  type: 'action',
  unsanitizedApiName: 'escalate-for-approval',
  osdkMetadata: $osdkMetadata,
};
