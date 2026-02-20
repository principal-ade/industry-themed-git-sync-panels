/**
 * Presence API Types
 * Types for user presence and GitHub social data
 */

export interface DeviceInfo {
  agentId: string;
  deviceName?: string;
  platform?: string;
  connectedAt: number;
  lastHeartbeat: number;
}

export interface RepositorySession {
  repoId: string;
  branch: string;
  openedAt: number;
  lastActivity: number;
  currentFile?: string;
  hasUnsavedChanges?: boolean;
  permissions: {
    canRead: boolean;
    canWrite: boolean;
    canAdmin: boolean;
  };
}

export interface UserPresence {
  userId: string;
  status: 'online' | 'away' | 'offline';
  openRepositories: RepositorySession[];
  activeRepository?: string;
  lastSeen: number;
  devices: DeviceInfo[];
  statusMessage?: string;
}

export interface PresenceStats {
  totalOnline: number;
  totalRepositories: number;
  activeCollaborations: number;
}

export interface PresenceData {
  users: UserPresence[];
  stats: PresenceStats;
}

export type PresenceStatus = 'online' | 'away' | 'offline';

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
