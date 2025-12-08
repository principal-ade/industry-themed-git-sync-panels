import React, { useCallback, useMemo, useState } from 'react';
import { useTheme } from '@principal-ade/industry-theme';
import {
  AlertCircle,
  ChevronDown,
  ChevronRight,
  Circle,
  FolderGit2,
  GitBranch,
  Loader2,
  Monitor,
  Globe,
  FileEdit,
  Search,
  Bug,
  Clock,
} from 'lucide-react';

import type { PanelComponentProps } from '../types';

/**
 * Repository session representing an open project
 */
export interface ProjectSession {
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
  agentId: string;
  clientType?: 'desktop' | 'web';
}

/**
 * Activity type for current user activity
 */
export interface CurrentActivity {
  type: 'editing' | 'reviewing' | 'debugging' | 'idle';
  details?: string;
}

/**
 * Props for the CurrentProjectsPanel content component
 */
export interface CurrentProjectsPanelProps {
  /** List of open project sessions */
  projects: ProjectSession[];
  /** Currently active/focused project ID */
  activeProject?: string;
  /** Current user activity */
  currentActivity?: CurrentActivity;
  /** Whether data is loading */
  isLoading?: boolean;
  /** Error message if data failed to load */
  error?: string | null;
  /** Callback when a project is selected */
  onProjectSelect?: (repoId: string) => void;
  /** Callback to set active project */
  onSetActiveProject?: (repoId: string) => void;
}

/**
 * Format relative time from timestamp
 */
function formatRelativeTime(timestamp: number): string {
  const now = Date.now();
  const diff = now - timestamp;

  const seconds = Math.floor(diff / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);

  if (seconds < 60) return 'just now';
  if (minutes < 60) return `${minutes}m ago`;
  if (hours < 24) return `${hours}h ago`;
  return `${days}d ago`;
}

/**
 * Get activity icon based on activity type
 */
function getActivityIcon(type: CurrentActivity['type']) {
  switch (type) {
    case 'editing':
      return FileEdit;
    case 'reviewing':
      return Search;
    case 'debugging':
      return Bug;
    case 'idle':
    default:
      return Clock;
  }
}

/**
 * Get activity color based on activity type
 */
function getActivityColor(type: CurrentActivity['type']): string {
  switch (type) {
    case 'editing':
      return '#3b82f6'; // blue
    case 'reviewing':
      return '#f59e0b'; // amber
    case 'debugging':
      return '#ef4444'; // red
    case 'idle':
    default:
      return '#6b7280'; // gray
  }
}

/**
 * CurrentProjectsPanelContent - Shows projects user is currently working on
 */
const CurrentProjectsPanelContent: React.FC<CurrentProjectsPanelProps> = ({
  projects,
  activeProject,
  currentActivity,
  isLoading = false,
  error,
  onProjectSelect,
  onSetActiveProject,
}) => {
  const { theme } = useTheme();
  const [collapsedSections, setCollapsedSections] = useState<Set<string>>(
    new Set()
  );

  const baseContainerStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
    backgroundColor: theme.colors.backgroundSecondary,
  };

  const renderState = (
    icon: React.ReactNode,
    title: string,
    description?: string
  ) => (
    <div style={baseContainerStyle}>
      <div
        style={{
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '32px',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '16px',
            maxWidth: '360px',
          }}
        >
          <div>{icon}</div>
          <div>
            <h3
              style={{
                margin: 0,
                marginBottom: '8px',
                color: theme.colors.text,
                fontSize: `${theme.fontSizes[3]}px`,
                fontWeight: theme.fontWeights.semibold,
                fontFamily: theme.fonts.body,
              }}
            >
              {title}
            </h3>
            {description && (
              <p
                style={{
                  margin: 0,
                  color: theme.colors.textSecondary,
                  lineHeight: theme.lineHeights.body,
                  fontFamily: theme.fonts.body,
                }}
              >
                {description}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  const toggleSection = useCallback((sectionId: string) => {
    setCollapsedSections((prev) => {
      const next = new Set(prev);
      if (next.has(sectionId)) {
        next.delete(sectionId);
      } else {
        next.add(sectionId);
      }
      return next;
    });
  }, []);

  // Group projects by device/agent
  const projectsByDevice = useMemo(() => {
    const grouped = new Map<string, ProjectSession[]>();

    projects.forEach((project) => {
      const key = project.clientType || 'unknown';
      const existing = grouped.get(key) || [];
      existing.push(project);
      grouped.set(key, existing);
    });

    return grouped;
  }, [projects]);

  // Find the active project details
  const activeProjectSession = useMemo(() => {
    return projects.find((p) => p.repoId === activeProject);
  }, [projects, activeProject]);

  // Get other projects (not the active one)
  const otherProjects = useMemo(() => {
    return projects.filter((p) => p.repoId !== activeProject);
  }, [projects, activeProject]);

  const hasData = projects.length > 0;
  const isInitialLoading = isLoading && !hasData;

  if (isInitialLoading) {
    return renderState(
      <Loader2
        className="animate-spin"
        size={32}
        style={{ color: theme.colors.textSecondary }}
      />,
      'Loading your projects...',
      'Fetching open repositories and activity.'
    );
  }

  if (error && !hasData) {
    return renderState(
      <AlertCircle
        size={32}
        style={{ color: theme.colors.error || '#ef4444' }}
      />,
      'Unable to load projects',
      error
    );
  }

  if (!hasData && !isLoading) {
    return renderState(
      <FolderGit2 size={48} style={{ color: theme.colors.textSecondary, opacity: 0.5 }} />,
      'No open projects',
      'Open a repository to see it here.'
    );
  }

  const contentContainerStyle: React.CSSProperties = {
    ...baseContainerStyle,
    padding: '16px',
    gap: '12px',
  };

  return (
    <div style={contentContainerStyle}>
      {error && hasData && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            padding: '10px 14px',
            borderRadius: '6px',
            backgroundColor: `${theme.colors.error || '#ef4444'}20`,
            color: theme.colors.error || '#ef4444',
            fontSize: `${theme.fontSizes[1]}px`,
            fontFamily: theme.fonts.body,
          }}
        >
          <AlertCircle size={16} />
          <span>{error}</span>
        </div>
      )}

      {/* Current Activity Card */}
      {currentActivity && (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px',
            backgroundColor: theme.colors.background,
            borderRadius: '6px',
            border: `1px solid ${theme.colors.border}`,
          }}
        >
          {React.createElement(getActivityIcon(currentActivity.type), {
            size: 16,
            style: { color: getActivityColor(currentActivity.type) },
          })}
          <div style={{ flex: 1 }}>
            <span
              style={{
                fontSize: `${theme.fontSizes[1]}px`,
                fontFamily: theme.fonts.body,
                fontWeight: theme.fontWeights.medium,
                color: theme.colors.text,
                textTransform: 'capitalize',
              }}
            >
              {currentActivity.type}
            </span>
            {currentActivity.details && (
              <span
                style={{
                  fontSize: `${theme.fontSizes[0]}px`,
                  fontFamily: theme.fonts.body,
                  color: theme.colors.textSecondary,
                  marginLeft: '8px',
                }}
              >
                {currentActivity.details}
              </span>
            )}
          </div>
        </div>
      )}

      {/* Scrollable content */}
      <div
        style={{
          flex: 1,
          overflowY: 'auto',
          display: 'flex',
          flexDirection: 'column',
          gap: '8px',
        }}
      >
        {/* Active Project Section */}
        {activeProjectSession && (
          <div>
            <button
              onClick={() => toggleSection('active')}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 12px',
                backgroundColor: theme.colors.background,
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                textAlign: 'left',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor =
                  theme.colors.backgroundTertiary;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = theme.colors.background;
              }}
            >
              <div
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                {collapsedSections.has('active') ? (
                  <ChevronRight size={16} color={theme.colors.textSecondary} />
                ) : (
                  <ChevronDown size={16} color={theme.colors.textSecondary} />
                )}
                <Circle
                  size={8}
                  fill="#10b981"
                  color="#10b981"
                />
                <span
                  style={{
                    fontSize: `${theme.fontSizes[2]}px`,
                    fontWeight: theme.fontWeights.semibold,
                    fontFamily: theme.fonts.body,
                    color: theme.colors.text,
                  }}
                >
                  Active Project
                </span>
              </div>
            </button>

            {!collapsedSections.has('active') && (
              <div
                style={{
                  paddingLeft: '12px',
                  marginTop: '4px',
                }}
              >
                <ProjectItem
                  project={activeProjectSession}
                  theme={theme}
                  isActive={true}
                  onSelect={onProjectSelect}
                  onSetActive={onSetActiveProject}
                />
              </div>
            )}
          </div>
        )}

        {/* Other Projects Section */}
        {otherProjects.length > 0 && (
          <div>
            <button
              onClick={() => toggleSection('other')}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 12px',
                backgroundColor: theme.colors.background,
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                textAlign: 'left',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor =
                  theme.colors.backgroundTertiary;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = theme.colors.background;
              }}
            >
              <div
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                {collapsedSections.has('other') ? (
                  <ChevronRight size={16} color={theme.colors.textSecondary} />
                ) : (
                  <ChevronDown size={16} color={theme.colors.textSecondary} />
                )}
                <FolderGit2 size={16} color={theme.colors.textSecondary} />
                <span
                  style={{
                    fontSize: `${theme.fontSizes[2]}px`,
                    fontWeight: theme.fontWeights.semibold,
                    fontFamily: theme.fonts.body,
                    color: theme.colors.text,
                  }}
                >
                  Open Projects
                </span>
              </div>
              <span
                style={{
                  fontSize: `${theme.fontSizes[0]}px`,
                  fontFamily: theme.fonts.body,
                  color: theme.colors.textSecondary,
                }}
              >
                {otherProjects.length}
              </span>
            </button>

            {!collapsedSections.has('other') && (
              <div
                style={{
                  paddingLeft: '12px',
                  marginTop: '4px',
                }}
              >
                {otherProjects.map((project) => (
                  <ProjectItem
                    key={`${project.repoId}-${project.agentId}`}
                    project={project}
                    theme={theme}
                    isActive={false}
                    onSelect={onProjectSelect}
                    onSetActive={onSetActiveProject}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Projects by Device Type */}
        {projectsByDevice.size > 1 && (
          <div>
            <button
              onClick={() => toggleSection('byDevice')}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '8px 12px',
                backgroundColor: theme.colors.background,
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                textAlign: 'left',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor =
                  theme.colors.backgroundTertiary;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = theme.colors.background;
              }}
            >
              <div
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                {collapsedSections.has('byDevice') ? (
                  <ChevronRight size={16} color={theme.colors.textSecondary} />
                ) : (
                  <ChevronDown size={16} color={theme.colors.textSecondary} />
                )}
                <Monitor size={16} color={theme.colors.textSecondary} />
                <span
                  style={{
                    fontSize: `${theme.fontSizes[2]}px`,
                    fontWeight: theme.fontWeights.semibold,
                    fontFamily: theme.fonts.body,
                    color: theme.colors.text,
                  }}
                >
                  By Device
                </span>
              </div>
              <span
                style={{
                  fontSize: `${theme.fontSizes[0]}px`,
                  fontFamily: theme.fonts.body,
                  color: theme.colors.textSecondary,
                }}
              >
                {projectsByDevice.size} devices
              </span>
            </button>

            {!collapsedSections.has('byDevice') && (
              <div
                style={{
                  paddingLeft: '12px',
                  marginTop: '4px',
                }}
              >
                {Array.from(projectsByDevice.entries()).map(
                  ([deviceType, deviceProjects]) => (
                    <div key={deviceType} style={{ marginBottom: '8px' }}>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '4px 8px',
                          color: theme.colors.textSecondary,
                          fontSize: `${theme.fontSizes[0]}px`,
                          fontFamily: theme.fonts.body,
                        }}
                      >
                        {deviceType === 'desktop' ? (
                          <Monitor size={12} />
                        ) : deviceType === 'web' ? (
                          <Globe size={12} />
                        ) : (
                          <Circle size={12} />
                        )}
                        <span style={{ textTransform: 'capitalize' }}>
                          {deviceType}
                        </span>
                        <span>({deviceProjects.length})</span>
                      </div>
                      {deviceProjects.map((project) => (
                        <ProjectItem
                          key={`${project.repoId}-${project.agentId}`}
                          project={project}
                          theme={theme}
                          isActive={project.repoId === activeProject}
                          onSelect={onProjectSelect}
                          onSetActive={onSetActiveProject}
                          compact
                        />
                      ))}
                    </div>
                  )
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Statistics Footer */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          padding: '8px 12px',
          borderTop: `1px solid ${theme.colors.border}`,
          fontSize: `${theme.fontSizes[0]}px`,
          fontFamily: theme.fonts.body,
          color: theme.colors.textSecondary,
        }}
      >
        <span>{projects.length} project{projects.length !== 1 ? 's' : ''} open</span>
        {projectsByDevice.size > 1 && (
          <span>{projectsByDevice.size} devices</span>
        )}
      </div>
    </div>
  );
};

interface ProjectItemProps {
  project: ProjectSession;
  theme: ReturnType<typeof useTheme>['theme'];
  isActive: boolean;
  onSelect?: (repoId: string) => void;
  onSetActive?: (repoId: string) => void;
  compact?: boolean;
}

const ProjectItem: React.FC<ProjectItemProps> = ({
  project,
  theme,
  isActive,
  onSelect,
  onSetActive,
  compact = false,
}) => {
  const handleClick = () => {
    onSelect?.(project.repoId);
  };

  const handleSetActive = (e: React.MouseEvent) => {
    e.stopPropagation();
    onSetActive?.(project.repoId);
  };

  // Parse repo ID to get owner and name
  const [owner, repoName] = project.repoId.includes('/')
    ? project.repoId.split('/')
    : ['', project.repoId];

  return (
    <div
      onClick={handleClick}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        gap: '10px',
        padding: compact ? '6px 8px' : '10px 12px',
        borderRadius: '6px',
        cursor: 'pointer',
        backgroundColor: isActive
          ? `${theme.colors.primary}10`
          : 'transparent',
        border: isActive ? `1px solid ${theme.colors.primary}40` : '1px solid transparent',
        transition: 'all 0.15s',
      }}
      onMouseEnter={(e) => {
        if (!isActive) {
          e.currentTarget.style.backgroundColor = theme.colors.backgroundTertiary;
        }
      }}
      onMouseLeave={(e) => {
        if (!isActive) {
          e.currentTarget.style.backgroundColor = 'transparent';
        }
      }}
    >
      {/* Repo Icon with client type indicator */}
      <div style={{ position: 'relative', flexShrink: 0 }}>
        <FolderGit2
          size={compact ? 16 : 20}
          style={{
            color: isActive ? theme.colors.primary : theme.colors.textSecondary,
          }}
        />
        {project.clientType && (
          <div
            style={{
              position: 'absolute',
              bottom: '-2px',
              right: '-4px',
              backgroundColor: theme.colors.backgroundSecondary,
              borderRadius: '50%',
              padding: '1px',
            }}
          >
            {project.clientType === 'desktop' ? (
              <Monitor size={8} color="#3b82f6" />
            ) : (
              <Globe size={8} color="#10b981" />
            )}
          </div>
        )}
      </div>

      {/* Project Details */}
      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            flexWrap: 'wrap',
          }}
        >
          {owner && (
            <span
              style={{
                fontSize: `${theme.fontSizes[compact ? 0 : 1]}px`,
                fontFamily: theme.fonts.body,
                color: theme.colors.textSecondary,
              }}
            >
              {owner}/
            </span>
          )}
          <span
            style={{
              fontSize: `${theme.fontSizes[compact ? 1 : 2]}px`,
              fontWeight: theme.fontWeights.medium,
              fontFamily: theme.fonts.body,
              color: theme.colors.text,
            }}
          >
            {repoName}
          </span>
          {project.hasUnsavedChanges && (
            <span
              style={{
                width: '6px',
                height: '6px',
                borderRadius: '50%',
                backgroundColor: '#f59e0b',
              }}
              title="Unsaved changes"
            />
          )}
        </div>

        {/* Branch and metadata */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
            marginTop: '4px',
            flexWrap: 'wrap',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: `${theme.fontSizes[0]}px`,
              fontFamily: theme.fonts.body,
              color: theme.colors.textSecondary,
            }}
          >
            <GitBranch size={12} />
            <span>{project.branch}</span>
          </div>

          <span
            style={{
              fontSize: `${theme.fontSizes[0]}px`,
              fontFamily: theme.fonts.body,
              color: theme.colors.textSecondary,
            }}
          >
            {formatRelativeTime(project.lastActivity)}
          </span>
        </div>

        {/* Current file if available */}
        {project.currentFile && !compact && (
          <div
            style={{
              marginTop: '4px',
              fontSize: `${theme.fontSizes[0]}px`,
              fontFamily: theme.fonts.monospace || 'monospace',
              color: theme.colors.textSecondary,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              whiteSpace: 'nowrap',
            }}
          >
            {project.currentFile}
          </div>
        )}
      </div>

      {/* Set Active Button */}
      {!isActive && onSetActive && (
        <button
          onClick={handleSetActive}
          style={{
            padding: '4px 8px',
            fontSize: `${theme.fontSizes[0]}px`,
            fontFamily: theme.fonts.body,
            fontWeight: theme.fontWeights.medium,
            color: theme.colors.primary,
            backgroundColor: 'transparent',
            border: `1px solid ${theme.colors.primary}`,
            borderRadius: '4px',
            cursor: 'pointer',
            flexShrink: 0,
            opacity: 0.8,
            transition: 'opacity 0.15s',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.opacity = '1';
            e.currentTarget.style.backgroundColor = `${theme.colors.primary}10`;
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.opacity = '0.8';
            e.currentTarget.style.backgroundColor = 'transparent';
          }}
          title="Set as active project"
        >
          Focus
        </button>
      )}
    </div>
  );
};

/**
 * CurrentProjectsPanelPreview - Preview component for panel selection
 */
export const CurrentProjectsPanelPreview: React.FC = () => {
  const { theme } = useTheme();

  return (
    <div
      style={{
        padding: '12px',
        fontSize: `${theme.fontSizes[0]}px`,
        fontFamily: theme.fonts.body,
        color: theme.colors.text,
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '6px',
          fontWeight: theme.fontWeights.semibold,
        }}
      >
        <FolderGit2 size={16} style={{ color: theme.colors.primary }} />
        <span>Current Projects</span>
      </div>
      <div
        style={{
          fontSize: `${theme.fontSizes[0]}px`,
          fontFamily: theme.fonts.body,
          color: theme.colors.textSecondary,
        }}
      >
        View repositories you are currently working on
      </div>
    </div>
  );
};

/**
 * Slice data interface for current-projects
 */
interface CurrentProjectsSliceData {
  projects: ProjectSession[];
  activeProject?: string;
  currentActivity?: CurrentActivity;
  isLoading: boolean;
  error: string | null;
}

/**
 * Extended actions interface for CurrentProjectsPanel
 */
interface CurrentProjectsPanelActions {
  selectProject?: (repoId: string) => Promise<void>;
  setActiveProject?: (repoId: string) => Promise<void>;
}

/**
 * CurrentProjectsPanel - Panel wrapper that extracts data from panel context
 *
 * This is the main exported component that integrates with the panel framework.
 * It expects 'current-projects' data slice to be available in the context.
 */
export const CurrentProjectsPanel: React.FC<PanelComponentProps> = ({
  context,
  actions,
  events,
}) => {
  const panelActions = actions as CurrentProjectsPanelActions | undefined;

  // Get data slice from panel context
  const currentProjectsSlice =
    context.getSlice<CurrentProjectsSliceData>('current-projects');

  // Handle project selection - emit event and call action
  const handleProjectSelect = useCallback(
    (repoId: string) => {
      events.emit({
        type: 'project:selected',
        source: 'git-sync.current-projects',
        timestamp: Date.now(),
        payload: { repoId },
      });
      panelActions?.selectProject?.(repoId);
    },
    [events, panelActions]
  );

  // Handle setting active project
  const handleSetActiveProject = useCallback(
    (repoId: string) => {
      events.emit({
        type: 'project:activated',
        source: 'git-sync.current-projects',
        timestamp: Date.now(),
        payload: { repoId },
      });
      panelActions?.setActiveProject?.(repoId);
    },
    [events, panelActions]
  );

  return (
    <CurrentProjectsPanelContent
      projects={currentProjectsSlice?.data?.projects ?? []}
      activeProject={currentProjectsSlice?.data?.activeProject}
      currentActivity={currentProjectsSlice?.data?.currentActivity}
      isLoading={context.isSliceLoading('current-projects')}
      error={currentProjectsSlice?.data?.error ?? null}
      onProjectSelect={handleProjectSelect}
      onSetActiveProject={handleSetActiveProject}
    />
  );
};

// Export the content component for direct use in Storybook
export { CurrentProjectsPanelContent };
