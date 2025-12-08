import { GitHubSocialPanel } from './panels/GitHubSocialPanel';
import { CurrentProjectsPanel } from './panels/CurrentProjectsPanel';
import type { PanelDefinition, PanelContextValue } from './types';
import { gitHubSocialPanelTools, currentProjectsPanelTools } from './tools';

/**
 * Export array of panel definitions.
 * This is the required export for panel extensions.
 */
export const panels: PanelDefinition[] = [
  {
    metadata: {
      id: 'git-sync.github-social',
      name: 'GitHub Network',
      icon: '👥',
      version: '0.1.0',
      author: 'Principal ADE',
      description:
        'View coworkers, followers, and following with real-time presence indicators',
      slices: ['github-social', 'presence'],
      tools: gitHubSocialPanelTools,
    },
    component: GitHubSocialPanel,

    onMount: async (context: PanelContextValue) => {
      // Refresh GitHub social data if available
      if (
        context.hasSlice('github-social') &&
        !context.isSliceLoading('github-social')
      ) {
        await context.refresh('repository', 'github-social');
      }

      // Refresh presence data if available
      if (context.hasSlice('presence') && !context.isSliceLoading('presence')) {
        await context.refresh('repository', 'presence');
      }
    },

    onUnmount: async (_context: PanelContextValue) => {
      // Cleanup if needed
    },
  },
  {
    metadata: {
      id: 'git-sync.current-projects',
      name: 'Current Projects',
      icon: '📁',
      version: '0.1.0',
      author: 'Principal ADE',
      description:
        'View repositories you are currently working on with activity status',
      slices: ['current-projects'],
      tools: currentProjectsPanelTools,
    },
    component: CurrentProjectsPanel,

    onMount: async (context: PanelContextValue) => {
      // Refresh current projects data if available
      if (
        context.hasSlice('current-projects') &&
        !context.isSliceLoading('current-projects')
      ) {
        await context.refresh('repository', 'current-projects');
      }
    },

    onUnmount: async (_context: PanelContextValue) => {
      // Cleanup if needed
    },
  },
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
} from './types/presence';
