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
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    citationDate: {
      displayName: 'CitationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    citedPatentNumber: {
      displayName: 'CitedPatentNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    citingPatentNumber: {
      displayName: 'CitingPatentNumber';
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
    isFrontierCitation: {
      displayName: 'IsFrontierCitation';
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
   * Record a directed citation relationship between two patent records in the citation graph.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly citationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly citedPatentNumber: ActionParam.PrimitiveType<'string'>;

    readonly citingPatentNumber: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFrontierCitation?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a directed citation relationship between two patent records in the citation graph.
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
 * Record a directed citation relationship between two patent records in the citation graph.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} citationDate
 * @param {ActionParam.PrimitiveType<"string">} citedPatentNumber
 * @param {ActionParam.PrimitiveType<"string">} citingPatentNumber
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFrontierCitation]
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerCitationEdge extends ActionDefinition<registerCitationEdge.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerCitationEdge';
    description: 'Record a directed citation relationship between two patent records in the citation graph.';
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
