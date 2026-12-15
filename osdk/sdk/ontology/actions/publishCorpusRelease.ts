import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace publishCorpusRelease {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    distinctCitedIds: {
      displayName: 'DistinctCitedIds';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
    frontierCount: {
      displayName: 'FrontierCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    releaseDate: {
      displayName: 'ReleaseDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    releaseTag: {
      displayName: 'ReleaseTag';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalCitationEdges: {
      displayName: 'TotalCitationEdges';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    totalPatents: {
      displayName: 'TotalPatents';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
   * Cut a new versioned release of the corpus, compute the manifest CID, and dispatch publication to the EPO custody tailnet nodes.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly distinctCitedIds?: ActionParam.PrimitiveType<'integer'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly frontierCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly releaseDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly releaseTag: ActionParam.PrimitiveType<'string'>;

    readonly totalCitationEdges?: ActionParam.PrimitiveType<'integer'> | null;

    readonly totalPatents: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Cut a new versioned release of the corpus, compute the manifest CID, and dispatch publication to the EPO custody tailnet nodes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: publishCorpusRelease.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<publishCorpusRelease.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Cut a new versioned release of the corpus, compute the manifest CID, and dispatch publication to the EPO custody tailnet nodes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} [distinctCitedIds]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [frontierCount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} releaseDate
 * @param {ActionParam.PrimitiveType<"string">} releaseTag
 * @param {ActionParam.PrimitiveType<"integer">} [totalCitationEdges]
 * @param {ActionParam.PrimitiveType<"integer">} totalPatents
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface publishCorpusRelease extends ActionDefinition<publishCorpusRelease.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'publishCorpusRelease';
    description: 'Cut a new versioned release of the corpus, compute the manifest CID, and dispatch publication to the EPO custody tailnet nodes.';
    displayName: 'Publish Corpus Release';
    modifiedEntities: {
      CorpusRelease: {
        created: true;
        modified: false;
      };
    };
    parameters: publishCorpusRelease.ParamsDefinition;
    rid: 'ri.action.publish-corpus-release';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'publish-corpus-release';

    signatures: publishCorpusRelease.Signatures;
  };
  apiName: 'publishCorpusRelease';
  type: 'action';
  unsanitizedApiName: 'publish-corpus-release';
  osdkMetadata: typeof $osdkMetadata;
}

export const publishCorpusRelease: publishCorpusRelease = {
  apiName: 'publishCorpusRelease',
  type: 'action',
  unsanitizedApiName: 'publish-corpus-release',
  osdkMetadata: $osdkMetadata,
};
