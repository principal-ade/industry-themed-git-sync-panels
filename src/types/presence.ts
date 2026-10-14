/**
 * Presence API Types
 * Re-exported from @principal-ai/control-tower-core for consistency
 */

import type {
  DeviceInfo as _DeviceInfo,
  RepositorySession as _RepositorySession,
  SerializableUserPresence,
  PresenceStats as _PresenceStats,
  PresenceStatus as _PresenceStatus,
} from '@principal-ai/control-tower-core';

// Re-export with aliases for backward compatibility
export type DeviceInfo = _DeviceInfo;
export type RepositorySession = _RepositorySession;
export type UserPresence = SerializableUserPresence;
export type PresenceStats = _PresenceStats;
export type PresenceStatus = _PresenceStatus;

export interface PresenceData {
  users: UserPresence[];
  stats: PresenceStats;
}

/**
 * GitHub User Types
 */
export interface GitHubUser {
  id: number;
  login: string;
  avatar_url: string;
  url: string;
  html_url: string;
  type: string;
  site_admin: boolean;
  name?: string | null;
  company?: string | null;
  location?: string | null;
  email?: string | null;
  bio?: string | null;
  public_repos?: number;
  public_gists?: number;
  followers?: number;
  following?: number;
  created_at?: string;
  updated_at?: string;
}

export interface GitHubOrganization {
  login: string;
  id: number;
  node_id: string;
  url: string;
  repos_url: string;
  events_url: string;
  hooks_url: string;
  issues_url: string;
  members_url: string;
  public_members_url: string;
  avatar_url: string;
  description: string | null;
}

export interface GitHubOrgMember {
  login: string;
  id: number;
  node_id: string;
  avatar_url: string;
  gravatar_id: string;
  url: string;
  html_url: string;
  followers_url: string;
  following_url: string;
  gists_url: string;
  starred_url: string;
  subscriptions_url: string;
  organizations_url: string;
  repos_url: string;
  events_url: string;
  received_events_url: string;
  type: string;
  site_admin: boolean;
}

/**
 * Panel-specific types
 */
export interface PersonWithOrg extends GitHubUser {
  organizations?: string[];
}

export interface SocialData {
  following: GitHubUser[];
  followers: GitHubUser[];
  organizations: GitHubOrganization[];
  orgMembers: Map<string, GitHubOrgMember[]>;
}

/**
 * Service interfaces for presence operations
 */
export interface PresenceServiceInterface {
  getUsers(): Promise<PresenceData>;
  getUsersInRepository(
    owner: string,
    repo: string
  ): Promise<{ repoId: string; users: UserPresence[]; totalUsers: number }>;
  getUser(userId: string): Promise<UserPresence | null>;
  setVisibility(visible: boolean): Promise<{ success: boolean; message?: string }>;
  onPresenceEvent(callback: (event: PresenceEvent) => void): () => void;
}

export interface PresenceEvent {
  type: string;
  payload: Record<string, unknown>;
  timestamp: number;
}

/**
 * GitHub service interface
 */
export interface GitHubServiceInterface {
  getUserFollowing(): Promise<GitHubUser[]>;
  getUserFollowers(): Promise<GitHubUser[]>;
  getUserOrganizations(): Promise<GitHubOrganization[]>;
  getOrgMembers(orgLogin: string): Promise<GitHubOrgMember[]>;
}

/**
 * Auth state interface
 */
export interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  isLoggingIn: boolean;
  loginError: string | null;
  user: GitHubUser | null;
  login: () => Promise<void>;
  logout: () => Promise<void>;
}

/**
 * Connection state interface
 */
export interface ConnectionState {
  isConnected: boolean;
}

// ============================================================================
// Panel-specific typed interfaces (v0.4.2 migration)
// ============================================================================

import type { PanelActions, PanelComponentProps, DataSlice } from '@principal-ade/panel-framework-core';

/**
 * GitHub Social slice data structure
 */
export interface GitHubSocialSliceData {
  isAuthenticated: boolean;
  isAuthLoading: boolean;
  isLoggingIn: boolean;
  loginError: string | null;
  user: GitHubUser | null;
  socialData: SocialData;
  isLoading: boolean;
  error: string | null;
}

/**
 * Presence slice data structure
 */
export interface PresenceSliceData {
  isConnected: boolean;
  isVisible: boolean;
  users: UserPresence[];
}

/**
 * Current projects slice data structure
 */
export interface CurrentProjectsSliceData {
  projects: import('../panels/CurrentProjectsPanel').ProjectSession[];
  activeProject?: string;
  currentActivity?: import('../panels/CurrentProjectsPanel').CurrentActivity;
  error: string | null;
}

/**
 * Actions for GitHubSocialPanel
 */
export interface GitHubSocialPanelActions extends PanelActions {
  login?: () => Promise<void>;
  toggleVisibility?: () => Promise<void>;
  connect?: () => Promise<void>;
  disconnect?: () => Promise<void>;
  selectUser?: (username: string) => Promise<void>;
}

/**
 * Context for GitHubSocialPanel
 */
export interface GitHubSocialPanelContext {
  githubSocial: DataSlice<GitHubSocialSliceData>;
  presence: DataSlice<PresenceSliceData>;
}

/**
 * Typed props for GitHubSocialPanel
 */
export type GitHubSocialPanelPropsTyped = PanelComponentProps<
  GitHubSocialPanelActions,
  GitHubSocialPanelContext
>;

/**
 * Actions for CurrentProjectsPanel
 */
export interface CurrentProjectsPanelActions extends PanelActions {
  selectProject?: (repoId: string) => Promise<void>;
  setActiveProject?: (repoId: string) => Promise<void>;
}

/**
 * Context for CurrentProjectsPanel
 */
export interface CurrentProjectsPanelContext {
  currentProjects: DataSlice<CurrentProjectsSliceData>;
}

/**
 * Typed props for CurrentProjectsPanel
 */
export type CurrentProjectsPanelPropsTyped = PanelComponentProps<
  CurrentProjectsPanelActions,
  CurrentProjectsPanelContext
>;
