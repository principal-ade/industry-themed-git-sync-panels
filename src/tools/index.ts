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
