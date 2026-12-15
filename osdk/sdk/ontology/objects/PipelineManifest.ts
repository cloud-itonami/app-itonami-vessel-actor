import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ActorIdentity } from './ActorIdentity.js';
import type { KotobaPlanningCell } from './KotobaPlanningCell.js';
import type { StorageProfile } from './StorageProfile.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PipelineManifest {
  export type PropertyKeys =
    | 'createdAt'
    | 'cronPipelineCount'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'manifestVersion'
    | 'subActorPathCount'
    | 'subscribeReposPipelineCount'
    | 'totalPipelineCount'
    | 'updatedAt'
    | 'validationDigest'
    | 'xrpcPipelineCount';

  export interface Links {
    readonly cells: KotobaPlanningCell.ObjectSet;
    readonly declaringIdentity: $SingleLinkAccessor<ActorIdentity>;
    readonly storageProfiles: StorageProfile.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CronPipelineCount'
     */
    readonly cronPipelineCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ManifestVersion'
     */
    readonly manifestVersion: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubActorPathCount'
     */
    readonly subActorPathCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SubscribeReposPipelineCount'
     */
    readonly subscribeReposPipelineCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TotalPipelineCount'
     */
    readonly totalPipelineCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'XrpcPipelineCount'
     */
    readonly xrpcPipelineCount: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PipelineManifest, PipelineManifest.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PipelineManifest.Props = keyof PipelineManifest.Props,
  > = $Osdk.Instance<PipelineManifest, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PipelineManifest.Props = keyof PipelineManifest.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PipelineManifest extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PipelineManifest';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PipelineManifest.ObjectSet;
    props: PipelineManifest.Props;
    linksType: PipelineManifest.Links;
    strictProps: PipelineManifest.StrictProps;
    requiredProps: 'entityId';
    apiName: 'PipelineManifest';
    description: 'The actor-manifest.jsonld declaration of 16 pipelines including xrpc, cron, and subscribeRepos variants.';
    displayName: 'Pipeline Manifest';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      cells: $ObjectMetadata.Link<KotobaPlanningCell, true>;
      declaringIdentity: $ObjectMetadata.Link<ActorIdentity, false>;
      storageProfiles: $ObjectMetadata.Link<StorageProfile, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CronPipelineCount'
       */
      cronPipelineCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ManifestVersion'
       */
      manifestVersion: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubActorPathCount'
       */
      subActorPathCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SubscribeReposPipelineCount'
       */
      subscribeReposPipelineCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TotalPipelineCount'
       */
      totalPipelineCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'XrpcPipelineCount'
       */
      xrpcPipelineCount: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.PipelineManifest';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const PipelineManifest = {
  type: 'object',
  apiName: 'PipelineManifest',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PipelineManifest',
  },
} satisfies PipelineManifest & { internalDoNotUseMetadata: { rid: string } } as PipelineManifest;
