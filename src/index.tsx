import { GitHubSocialPanel } from './panels/GitHubSocialPanel';
import { CurrentProjectsPanel } from './panels/CurrentProjectsPanel';
import type {
  PanelDefinition,
  GitHubSocialPanelActions,
  GitHubSocialPanelContext,
  CurrentProjectsPanelActions,
  CurrentProjectsPanelContext,
} from './types';
import { gitHubSocialPanelTools, currentProjectsPanelTools } from './tools';

/**
 * GitHub Social Panel definition
 */
const gitHubSocialPanelDef: PanelDefinition<
  GitHubSocialPanelActions,
  GitHubSocialPanelContext
> = {
  metadata: {
    id: 'git-sync.github-social',
    name: 'GitHub Network',
    icon: '👥',
    version: '0.1.0',
    author: 'Principal ADE',
    description:
      'View coworkers, followers, and following with real-time presence indicators',
    slices: ['githubSocial', 'presence'],
    tools: gitHubSocialPanelTools,
  },
  component: GitHubSocialPanel,

  onMount: async (context) => {
    // Refresh GitHub social data if available
    if (context.githubSocial && !context.githubSocial.loading) {
      await context.githubSocial.refresh();
    }

    // Refresh presence data if available
    if (context.presence && !context.presence.loading) {
      await context.presence.refresh();
    }
  },

  onUnmount: async () => {
    // Cleanup if needed
  },
};

/**
 * Current Projects Panel definition
 */
const currentProjectsPanelDef: PanelDefinition<
  CurrentProjectsPanelActions,
  CurrentProjectsPanelContext
> = {
  metadata: {
    id: 'git-sync.current-projects',
    name: 'Current Projects',
    icon: '📁',
    version: '0.1.0',
    author: 'Principal ADE',
    description:
      'View repositories you are currently working on with activity status',
    slices: ['currentProjects'],
    tools: currentProjectsPanelTools,
  },
  component: CurrentProjectsPanel,

  onMount: async (context) => {
    // Refresh current projects data if available
    if (context.currentProjects && !context.currentProjects.loading) {
      await context.currentProjects.refresh();
    }
  },

  onUnmount: async () => {
    // Cleanup if needed
  },
};

/**
 * Export array of panel definitions.
 * This is the required export for panel extensions.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const panels: PanelDefinition<any, any>[] = [
  gitHubSocialPanelDef,
  currentProjectsPanelDef,
];

/**
 * Called once when the entire package is loaded.
 */
export const onPackageLoad = async () => {
  // Package initialization if needed
};

/**
 * Called once when the package is unloaded.
 */
export const onPackageUnload = async () => {
  // Package cleanup if needed
};

/**
 * Export tools for server-safe imports.
 * Use '@principal-ade/git-sync-panels/tools' to import without React dependencies.
 */
export {
  // GitHub Social Panel tools
  gitHubSocialPanelTools,
  gitHubSocialPanelToolsMetadata,
  toggleSocialSectionTool,
  toggleVisibilityTool,
  viewUserProfileTool,
  // Current Projects Panel tools
  currentProjectsPanelTools,
  currentProjectsPanelToolsMetadata,
  selectProjectTool,
  setActiveProjectTool,
  toggleProjectsSectionTool,
} from './tools';

/**
 * Export panel components for direct use
 */
export {
  GitHubSocialPanel,
  GitHubSocialPanelContent,
  GitHubSocialPanelPreview,
} from './panels/GitHubSocialPanel';
export type { GitHubSocialPanelProps } from './panels/GitHubSocialPanel';

export {
  CurrentProjectsPanel,
  CurrentProjectsPanelContent,
  CurrentProjectsPanelPreview,
} from './panels/CurrentProjectsPanel';
export type {
  CurrentProjectsPanelProps,
  ProjectSession,
  CurrentActivity,
} from './panels/CurrentProjectsPanel';

/**
 * Export utility components
 */
export { UserAvatar } from './components/UserAvatar';

/**
 * Export types
 */
export type {
  // Presence types
  DeviceInfo,
  RepositorySession,
  UserPresence,
  PresenceStats,
  PresenceData,
  PresenceStatus,
  PresenceEvent,
  PresenceServiceInterface,
  // GitHub types
  GitHubUser,
  GitHubOrganization,
  GitHubOrgMember,
  PersonWithOrg,
  SocialData,
  GitHubServiceInterface,
  // Auth types
  AuthState,
  ConnectionState,
  // Slice data types
  GitHubSocialSliceData,
  PresenceSliceData,
  CurrentProjectsSliceData,
} from './types/presence';
