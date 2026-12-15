import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace bindDocumentToCase {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    bindingHash: {
      displayName: 'BindingHash';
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
    documentType: {
      displayName: 'DocumentType';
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
    isBound: {
      displayName: 'IsBound';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scannedAt: {
      displayName: 'ScannedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    sourceProvenance: {
      displayName: 'SourceProvenance';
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
   * Bind a scanned document to a case file, computing the binding hash and updating provenance.
   */
  export interface Params {
    readonly bindingHash: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentType: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isBound?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scannedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly sourceProvenance: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Bind a scanned document to a case file, computing the binding hash and updating provenance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: bindDocumentToCase.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<bindDocumentToCase.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Bind a scanned document to a case file, computing the binding hash and updating provenance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} bindingHash
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} documentType
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isBound]
 * @param {ActionParam.PrimitiveType<"timestamp">} [scannedAt]
 * @param {ActionParam.PrimitiveType<"string">} sourceProvenance
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface bindDocumentToCase extends ActionDefinition<bindDocumentToCase.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'bindDocumentToCase';
    description: 'Bind a scanned document to a case file, computing the binding hash and updating provenance.';
    displayName: 'Bind Document to Case';
    modifiedEntities: {
      DocumentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: bindDocumentToCase.ParamsDefinition;
    rid: 'ri.action.bind-document-to-case';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'bind-document-to-case';

    signatures: bindDocumentToCase.Signatures;
  };
  apiName: 'bindDocumentToCase';
  type: 'action';
  unsanitizedApiName: 'bind-document-to-case';
  osdkMetadata: typeof $osdkMetadata;
}

export const bindDocumentToCase: bindDocumentToCase = {
  apiName: 'bindDocumentToCase',
  type: 'action',
  unsanitizedApiName: 'bind-document-to-case',
  osdkMetadata: $osdkMetadata,
};
