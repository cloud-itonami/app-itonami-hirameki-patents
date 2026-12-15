import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace harvestPatentRecord {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    abstractText: {
      displayName: 'AbstractText';
      multiplicity: false;
      nullable: true;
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
    filingDate: {
      displayName: 'FilingDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    grantDate: {
      displayName: 'GrantDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    patentNumber: {
      displayName: 'PatentNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    title: {
      displayName: 'Title';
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
   * Ingest a new patent bibliographic record from a source journal (e.g. Google Patents) into the hirameki corpus, enforcing G6 (no person-level inventor data) and G1 (release-map-only
   */
  export interface Params {
    readonly abstractText?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly filingDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly grantDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly patentNumber: ActionParam.PrimitiveType<'string'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Ingest a new patent bibliographic record from a source journal (e.g. Google Patents) into the hirameki corpus, enforcing G6 (no person-level inventor data) and G1 (release-map-only
     */
    applyAction<OP extends ApplyActionOptions>(
      args: harvestPatentRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<harvestPatentRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Ingest a new patent bibliographic record from a source journal (e.g. Google Patents) into the hirameki corpus, enforcing G6 (no person-level inventor data) and G1 (release-map-only
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [abstractText]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [filingDate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [grantDate]
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"string">} patentNumber
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface harvestPatentRecord extends ActionDefinition<harvestPatentRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'harvestPatentRecord';
    description: 'Ingest a new patent bibliographic record from a source journal (e.g. Google Patents) into the hirameki corpus, enforcing G6 (no person-level inventor data) and G1 (release-map-only';
    displayName: 'Harvest Patent Record';
    modifiedEntities: {
      PatentRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: harvestPatentRecord.ParamsDefinition;
    rid: 'ri.action.harvest-patent-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'harvest-patent-record';

    signatures: harvestPatentRecord.Signatures;
  };
  apiName: 'harvestPatentRecord';
  type: 'action';
  unsanitizedApiName: 'harvest-patent-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const harvestPatentRecord: harvestPatentRecord = {
  apiName: 'harvestPatentRecord',
  type: 'action',
  unsanitizedApiName: 'harvest-patent-record',
  osdkMetadata: $osdkMetadata,
};
