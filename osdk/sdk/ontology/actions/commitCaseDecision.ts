import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace commitCaseDecision {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    matterTitle: {
      displayName: 'MatterTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    matterType: {
      displayName: 'MatterType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    openedAt: {
      displayName: 'OpenedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    priorityScore: {
      displayName: 'PriorityScore';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Commit the final decision for a case file after governor approval, writing to the audit ledger.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly matterTitle: ActionParam.PrimitiveType<'string'>;

    readonly matterType: ActionParam.PrimitiveType<'string'>;

    readonly openedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly priorityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Commit the final decision for a case file after governor approval, writing to the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: commitCaseDecision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<commitCaseDecision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Commit the final decision for a case file after governor approval, writing to the audit ledger.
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
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} matterTitle
 * @param {ActionParam.PrimitiveType<"string">} matterType
 * @param {ActionParam.PrimitiveType<"timestamp">} openedAt
 * @param {ActionParam.PrimitiveType<"double">} [priorityScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface commitCaseDecision extends ActionDefinition<commitCaseDecision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'commitCaseDecision';
    description: 'Commit the final decision for a case file after governor approval, writing to the audit ledger.';
    displayName: 'Commit Case Decision';
    modifiedEntities: {
      CaseFile: {
        created: true;
        modified: false;
      };
    };
    parameters: commitCaseDecision.ParamsDefinition;
    rid: 'ri.action.commit-case-decision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'commit-case-decision';

    signatures: commitCaseDecision.Signatures;
  };
  apiName: 'commitCaseDecision';
  type: 'action';
  unsanitizedApiName: 'commit-case-decision';
  osdkMetadata: typeof $osdkMetadata;
}

export const commitCaseDecision: commitCaseDecision = {
  apiName: 'commitCaseDecision',
  type: 'action',
  unsanitizedApiName: 'commit-case-decision',
  osdkMetadata: $osdkMetadata,
};
