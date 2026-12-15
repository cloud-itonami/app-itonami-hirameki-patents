import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace attestCustodyNode {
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
    ipfsCid: {
      displayName: 'IpfsCid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isLive: {
      displayName: 'IsLive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastHeartbeat: {
      displayName: 'LastHeartbeat';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    nodeId: {
      displayName: 'NodeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proofHash: {
      displayName: 'ProofHash';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    role: {
      displayName: 'Role';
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
   * Record a proof-of-custody attestation for an EPO custody node, verifying its IPFS manifest hash and tailnet liveness before accepting it as a verifier.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ipfsCid: ActionParam.PrimitiveType<'string'>;

    readonly isLive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastHeartbeat?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly nodeId: ActionParam.PrimitiveType<'string'>;

    readonly proofHash?: ActionParam.PrimitiveType<'string'> | null;

    readonly role: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a proof-of-custody attestation for an EPO custody node, verifying its IPFS manifest hash and tailnet liveness before accepting it as a verifier.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: attestCustodyNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<attestCustodyNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a proof-of-custody attestation for an EPO custody node, verifying its IPFS manifest hash and tailnet liveness before accepting it as a verifier.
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
 * @param {ActionParam.PrimitiveType<"string">} ipfsCid
 * @param {ActionParam.PrimitiveType<"boolean">} [isLive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHeartbeat]
 * @param {ActionParam.PrimitiveType<"string">} nodeId
 * @param {ActionParam.PrimitiveType<"string">} [proofHash]
 * @param {ActionParam.PrimitiveType<"string">} role
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface attestCustodyNode extends ActionDefinition<attestCustodyNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'attestCustodyNode';
    description: 'Record a proof-of-custody attestation for an EPO custody node, verifying its IPFS manifest hash and tailnet liveness before accepting it as a verifier.';
    displayName: 'Attest Custody Node';
    modifiedEntities: {
      EpoCustodyNode: {
        created: true;
        modified: false;
      };
    };
    parameters: attestCustodyNode.ParamsDefinition;
    rid: 'ri.action.attest-custody-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'attest-custody-node';

    signatures: attestCustodyNode.Signatures;
  };
  apiName: 'attestCustodyNode';
  type: 'action';
  unsanitizedApiName: 'attest-custody-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const attestCustodyNode: attestCustodyNode = {
  apiName: 'attestCustodyNode',
  type: 'action',
  unsanitizedApiName: 'attest-custody-node',
  osdkMetadata: $osdkMetadata,
};
