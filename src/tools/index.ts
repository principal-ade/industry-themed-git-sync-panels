/**
 * Panel Tools
 *
 * UTCP-compatible tools for this panel extension.
 * These tools can be invoked by AI agents and emit events that panels listen for.
 *
 * IMPORTANT: This file should NOT import any React components to ensure
 * it can be imported server-side without pulling in React dependencies.
 * Use the './tools' subpath export for server-safe imports.
 */

import type { PanelTool, PanelToolsMetadata } from '@principal-ade/utcp-panel-event';

// =============================================================================
// GitHub Social Panel Tools
// =============================================================================

/**
 * Tool: Toggle Section
 * Toggles visibility of user sections (online, coworkers, following, followers)
 */
export const toggleSocialSectionTool: PanelTool = {
  name: 'toggle_social_section',
  description: 'Toggles the visibility of a section in the GitHub Social panel',
  inputs: {
    type: 'object',
    properties: {
      section: {
        type: 'string',
        enum: ['onlineNow', 'coworkers', 'following', 'followers'],
        description: 'The section to toggle',
      },
      expanded: {
        type: 'boolean',
        description: 'Whether to expand (true) or collapse (false) the section',
      },
    },
    required: ['section'],
  },
  outputs: {
    type: 'object',
    properties: {
      success: { type: 'boolean' },
      section: { type: 'string' },
      expanded: { type: 'boolean' },
    },
  },
  tags: ['ui', 'toggle', 'section', 'social'],
  tool_call_template: {
    call_template_type: 'panel_event',
    event_type: 'git-sync.github-social:toggle-section',
  },
};

/**
 * Tool: Toggle Visibility
 * Toggles the user's online/away status
 */
export const toggleVisibilityTool: PanelTool = {
  name: 'toggle_visibility',
  description: 'Toggles your visibility status between online and away',
  inputs: {
    type: 'object',
    properties: {
      visible: {
        type: 'boolean',
        description: 'Set to true for online, false for away',
      },
    },
  },
  outputs: {
    type: 'object',
    properties: {
      success: { type: 'boolean' },
      visible: { type: 'boolean' },
    },
  },
  tags: ['presence', 'visibility', 'status'],
  tool_call_template: {
    call_template_type: 'panel_event',
    event_type: 'git-sync.github-social:toggle-visibility',
  },
};

/**
 * Tool: View User Profile
 * Opens a user's GitHub profile
 */
export const viewUserProfileTool: PanelTool = {
  name: 'view_user_profile',
  description: 'Opens the GitHub profile for a specific user',
  inputs: {
    type: 'object',
    properties: {
      username: {
        type: 'string',
        description: 'GitHub username to view',
      },
    },
    required: ['username'],
  },
  outputs: {
    type: 'object',
    properties: {
      success: { type: 'boolean' },
      url: { type: 'string' },
    },
  },
  tags: ['github', 'profile', 'navigation'],
  tool_call_template: {
    call_template_type: 'panel_event',
    event_type: 'git-sync.github-social:view-profile',
  },
};

/**
 * All GitHub Social panel tools
 */
export const gitHubSocialPanelTools: PanelTool[] = [
  toggleSocialSectionTool,
  toggleVisibilityTool,
  viewUserProfileTool,
];

/**
 * GitHub Social Panel tools metadata for registration
 */
export const gitHubSocialPanelToolsMetadata: PanelToolsMetadata = {
  id: 'git-sync.github-social',
  name: 'GitHub Social Panel',
  description: 'Tools for managing GitHub social connections and presence',
  tools: gitHubSocialPanelTools,
};

// =============================================================================
// Current Projects Panel Tools
// =============================================================================

/**
 * Tool: Select Project
 * Selects a project to view details
 */
export const selectProjectTool: PanelTool = {
  name: 'select_project',
  description: 'Selects a project to view its details',
  inputs: {
    type: 'object',
    properties: {
      repoId: {
        type: 'string',
        description: 'The repository ID (owner/repo format) to select',
      },
    },
    required: ['repoId'],
  },
  outputs: {
    type: 'object',
    properties: {
      success: { type: 'boolean' },
      repoId: { type: 'string' },
    },
  },
  tags: ['project', 'selection', 'navigation'],
  tool_call_template: {
    call_template_type: 'panel_event',
    event_type: 'git-sync.current-projects:select-project',
  },
};

/**
 * Tool: Set Active Project
 * Sets a project as the currently active/focused project
 */
export const setActiveProjectTool: PanelTool = {
  name: 'set_active_project',
  description: 'Sets a project as the currently active/focused project',
  inputs: {
    type: 'object',
    properties: {
      repoId: {
        type: 'string',
        description: 'The repository ID (owner/repo format) to set as active',
      },
    },
    required: ['repoId'],
  },
  outputs: {
    type: 'object',
    properties: {
      success: { type: 'boolean' },
      repoId: { type: 'string' },
    },
  },
  tags: ['project', 'active', 'focus'],
  tool_call_template: {
    call_template_type: 'panel_event',
    event_type: 'git-sync.current-projects:set-active',
  },
};

/**
 * Tool: Toggle Projects Section
 * Toggles visibility of a section in the Current Projects panel
 */
export const toggleProjectsSectionTool: PanelTool = {
  name: 'toggle_projects_section',
  description: 'Toggles the visibility of a section in the Current Projects panel',
  inputs: {
    type: 'object',
    properties: {
      section: {
        type: 'string',
        enum: ['active', 'other', 'byDevice'],
        description: 'The section to toggle',
      },
      expanded: {
        type: 'boolean',
        description: 'Whether to expand (true) or collapse (false) the section',
      },
    },
    required: ['section'],
  },
  outputs: {
    type: 'object',
    properties: {
      success: { type: 'boolean' },
      section: { type: 'string' },
      expanded: { type: 'boolean' },
    },
  },
  tags: ['ui', 'toggle', 'section', 'projects'],
  tool_call_template: {
    call_template_type: 'panel_event',
    event_type: 'git-sync.current-projects:toggle-section',
  },
};

/**
 * All Current Projects panel tools
 */
export const currentProjectsPanelTools: PanelTool[] = [
  selectProjectTool,
  setActiveProjectTool,
  toggleProjectsSectionTool,
];

/**
 * Current Projects Panel tools metadata for registration
 */
export const currentProjectsPanelToolsMetadata: PanelToolsMetadata = {
  id: 'git-sync.current-projects',
  name: 'Current Projects Panel',
  description: 'Tools for managing and viewing current projects',
  tools: currentProjectsPanelTools,
};
