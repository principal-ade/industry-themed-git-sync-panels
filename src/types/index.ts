/**
 * Panel Extension Type Definitions
 *
 * Re-exports core types from @principal-ade/panel-framework-core
 */

// Re-export all core types from panel-framework-core
export type {
  // Core data types
  DataSlice,
  WorkspaceMetadata,
  RepositoryMetadata,
  FileTreeSource,
  ActiveFileSlice,

  // Event system
  PanelEventType,
  PanelEvent,
  PanelEventEmitter,

  // Panel interface
  PanelActions,
  PanelContextValue,
  PanelComponentProps,

  // Panel definition
  PanelMetadata,
  PanelLifecycleHooks,
  PanelDefinition,
  PanelModule,

  // Registry types
  PanelRegistryEntry,
  PanelLoader,
  PanelRegistryConfig,

  // Tool types (UTCP-compatible)
  PanelTool,
  PanelToolsMetadata,
  JsonSchema,
  PanelEventCallTemplate,
} from '@principal-ade/panel-framework-core';

// Re-export presence and GitHub types
export type {
  DeviceInfo,
  RepositorySession,
  UserPresence,
  PresenceStats,
  PresenceData,
  PresenceStatus,
  GitHubUser,
  GitHubOrganization,
  GitHubOrgMember,
  PersonWithOrg,
  SocialData,
  PresenceServiceInterface,
  PresenceEvent,
  GitHubServiceInterface,
  AuthState,
  ConnectionState,
  // Slice data types
  GitHubSocialSliceData,
  PresenceSliceData,
  CurrentProjectsSliceData,
  // Panel-specific typed props (v0.4.2 migration)
  GitHubSocialPanelActions,
  GitHubSocialPanelContext,
  GitHubSocialPanelPropsTyped,
  CurrentProjectsPanelActions,
  CurrentProjectsPanelContext,
  CurrentProjectsPanelPropsTyped,
} from './presence';

// Re-export current projects types
export type {
  ProjectSession,
  CurrentActivity,
  CurrentProjectsPanelProps,
} from '../panels/CurrentProjectsPanel';
