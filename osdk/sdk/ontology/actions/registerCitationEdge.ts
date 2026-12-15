import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerCitationEdge {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    citationSource: {
      displayName: 'CitationSource';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    citationYear: {
      displayName: 'CitationYear';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    citedPatentId: {
      displayName: 'CitedPatentId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    citingPatentId: {
      displayName: 'CitingPatentId';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Create a directed citation edge between two patent records, validating that both endpoints exist and that the edge does not duplicate an existing citation.
   */
  export interface Params {
    readonly citationSource?: ActionParam.PrimitiveType<'string'> | null;

    readonly citationYear: ActionParam.PrimitiveType<'integer'>;

    readonly citedPatentId: ActionParam.PrimitiveType<'string'>;

    readonly citingPatentId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a directed citation edge between two patent records, validating that both endpoints exist and that the edge does not duplicate an existing citation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerCitationEdge.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerCitationEdge.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a directed citation edge between two patent records, validating that both endpoints exist and that the edge does not duplicate an existing citation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [citationSource]
 * @param {ActionParam.PrimitiveType<"integer">} citationYear
 * @param {ActionParam.PrimitiveType<"string">} citedPatentId
 * @param {ActionParam.PrimitiveType<"string">} citingPatentId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCitationEdge extends ActionDefinition<registerCitationEdge.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCitationEdge';
    description: 'Create a directed citation edge between two patent records, validating that both endpoints exist and that the edge does not duplicate an existing citation.';
    displayName: 'Register Citation Edge';
    modifiedEntities: {
      CitationEdge: {
        created: true;
        modified: false;
      };
    };
    parameters: registerCitationEdge.ParamsDefinition;
    rid: 'ri.action.register-citation-edge';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-citation-edge';

    signatures: registerCitationEdge.Signatures;
  };
  apiName: 'registerCitationEdge';
  type: 'action';
  unsanitizedApiName: 'register-citation-edge';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerCitationEdge: registerCitationEdge = {
  apiName: 'registerCitationEdge',
  type: 'action',
  unsanitizedApiName: 'register-citation-edge',
  osdkMetadata: $osdkMetadata,
};
