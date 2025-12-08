import type { Meta, StoryObj } from '@storybook/react-vite';
import { CurrentProjectsPanelContent } from './CurrentProjectsPanel';
import { ThemeProvider } from '@principal-ade/industry-theme';
import type { ProjectSession, CurrentActivity } from './CurrentProjectsPanel';

// Helper to create mock project sessions
const createMockProject = (
  repoId: string,
  overrides: Partial<ProjectSession> = {}
): ProjectSession => ({
  repoId,
  branch: 'main',
  openedAt: Date.now() - 3600000, // 1 hour ago
  lastActivity: Date.now() - 300000, // 5 minutes ago
  permissions: {
    canRead: true,
    canWrite: true,
    canAdmin: false,
  },
  agentId: 'agent-1',
  clientType: 'desktop',
  ...overrides,
});

// Mock data sets
const mockProjects: ProjectSession[] = [
  createMockProject('principal-ai/control-tower', {
    branch: 'feature/presence-tracking',
    lastActivity: Date.now() - 60000, // 1 minute ago
    currentFile: 'src/presence/RepositoryPresenceExtension.ts',
    hasUnsavedChanges: true,
    clientType: 'desktop',
  }),
  createMockProject('principal-ai/panel-framework', {
    branch: 'main',
    lastActivity: Date.now() - 1800000, // 30 minutes ago
    clientType: 'desktop',
  }),
  createMockProject('principal-ai/industry-theme', {
    branch: 'develop',
    lastActivity: Date.now() - 7200000, // 2 hours ago
    clientType: 'web',
    agentId: 'agent-2',
  }),
];

const mockProjectsMultiDevice: ProjectSession[] = [
  createMockProject('principal-ai/control-tower', {
    branch: 'feature/presence-tracking',
    lastActivity: Date.now() - 60000,
    currentFile: 'src/presence/RepositoryPresenceExtension.ts',
    hasUnsavedChanges: true,
    clientType: 'desktop',
    agentId: 'desktop-agent-1',
  }),
  createMockProject('principal-ai/panel-framework', {
    branch: 'main',
    lastActivity: Date.now() - 1800000,
    clientType: 'desktop',
    agentId: 'desktop-agent-1',
  }),
  createMockProject('principal-ai/docs', {
    branch: 'main',
    lastActivity: Date.now() - 300000,
    clientType: 'web',
    agentId: 'web-agent-1',
  }),
  createMockProject('principal-ai/industry-theme', {
    branch: 'develop',
    lastActivity: Date.now() - 7200000,
    clientType: 'web',
    agentId: 'web-agent-1',
  }),
];

const mockActivity: CurrentActivity = {
  type: 'editing',
  details: 'RepositoryPresenceExtension.ts',
};

/**
 * CurrentProjectsPanel displays repositories the user is currently working on
 * with activity status and device information.
 */
const meta = {
  title: 'Panels/CurrentProjectsPanel',
  component: CurrentProjectsPanelContent,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Shows repositories the user is currently working on, organized by active project and device type, with activity indicators and branch information.',
      },
    },
  },
  tags: ['autodocs'],
  decorators: [
    (Story) => (
      <ThemeProvider>
        <div style={{ height: '100vh', background: '#1a1a2e' }}>
          <Story />
        </div>
      </ThemeProvider>
    ),
  ],
  argTypes: {
    isLoading: {
      control: 'boolean',
      description: 'Whether data is loading',
    },
    error: {
      control: 'text',
      description: 'Error message if data failed to load',
    },
    activeProject: {
      control: 'text',
      description: 'Currently active/focused project ID',
    },
  },
} satisfies Meta<typeof CurrentProjectsPanelContent>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default state with projects loaded and one active
 */
export const Default: Story = {
  args: {
    projects: mockProjects,
    activeProject: 'principal-ai/control-tower',
    currentActivity: mockActivity,
    onProjectSelect: (repoId) => {
      console.log('Project selected:', repoId);
    },
    onSetActiveProject: (repoId) => {
      console.log('Set active project:', repoId);
    },
  },
};

/**
 * Loading state
 */
export const Loading: Story = {
  args: {
    projects: [],
    isLoading: true,
  },
};

/**
 * Error state with no data
 */
export const ErrorState: Story = {
  args: {
    projects: [],
    error: 'Failed to load project data. Connection to presence server lost.',
  },
};

/**
 * Error with partial data loaded
 */
export const ErrorWithPartialData: Story = {
  args: {
    projects: mockProjects.slice(0, 1),
    activeProject: 'principal-ai/control-tower',
    error: 'Failed to sync some projects. Retrying...',
  },
};

/**
 * No open projects
 */
export const EmptyState: Story = {
  args: {
    projects: [],
  },
};

/**
 * Single project active
 */
export const SingleProject: Story = {
  args: {
    projects: [mockProjects[0]],
    activeProject: 'principal-ai/control-tower',
    currentActivity: mockActivity,
  },
};

/**
 * Multiple projects, no active one
 */
export const NoActiveProject: Story = {
  args: {
    projects: mockProjects,
    currentActivity: {
      type: 'idle',
    },
  },
};

/**
 * Projects from multiple devices
 */
export const MultipleDevices: Story = {
  args: {
    projects: mockProjectsMultiDevice,
    activeProject: 'principal-ai/control-tower',
    currentActivity: mockActivity,
  },
};

/**
 * Editing activity
 */
export const EditingActivity: Story = {
  args: {
    projects: mockProjects,
    activeProject: 'principal-ai/control-tower',
    currentActivity: {
      type: 'editing',
      details: 'CurrentProjectsPanel.tsx',
    },
  },
};

/**
 * Reviewing activity
 */
export const ReviewingActivity: Story = {
  args: {
    projects: mockProjects,
    activeProject: 'principal-ai/control-tower',
    currentActivity: {
      type: 'reviewing',
      details: 'PR #42: Add presence tracking',
    },
  },
};

/**
 * Debugging activity
 */
export const DebuggingActivity: Story = {
  args: {
    projects: mockProjects,
    activeProject: 'principal-ai/control-tower',
    currentActivity: {
      type: 'debugging',
      details: 'TypeError in PresenceExtension',
    },
  },
};

/**
 * Idle activity
 */
export const IdleActivity: Story = {
  args: {
    projects: mockProjects,
    activeProject: 'principal-ai/control-tower',
    currentActivity: {
      type: 'idle',
    },
  },
};

/**
 * Projects with unsaved changes
 */
export const UnsavedChanges: Story = {
  args: {
    projects: [
      createMockProject('principal-ai/control-tower', {
        branch: 'feature/unsaved',
        lastActivity: Date.now() - 60000,
        hasUnsavedChanges: true,
        currentFile: 'src/index.ts',
      }),
      createMockProject('principal-ai/panel-framework', {
        branch: 'main',
        lastActivity: Date.now() - 300000,
        hasUnsavedChanges: true,
      }),
      createMockProject('principal-ai/docs', {
        branch: 'main',
        lastActivity: Date.now() - 600000,
        hasUnsavedChanges: false,
      }),
    ],
    activeProject: 'principal-ai/control-tower',
    currentActivity: {
      type: 'editing',
      details: 'Multiple files modified',
    },
  },
};

/**
 * All web clients
 */
export const AllWebClients: Story = {
  args: {
    projects: mockProjects.map((p) => ({
      ...p,
      clientType: 'web' as const,
    })),
    activeProject: 'principal-ai/control-tower',
  },
};

/**
 * Large number of projects
 */
export const ManyProjects: Story = {
  args: {
    projects: Array.from({ length: 15 }, (_, i) =>
      createMockProject(`principal-ai/project-${i + 1}`, {
        branch: i % 3 === 0 ? 'main' : i % 3 === 1 ? 'develop' : `feature/task-${i}`,
        lastActivity: Date.now() - i * 600000,
        clientType: i % 2 === 0 ? 'desktop' : 'web',
        agentId: i % 2 === 0 ? 'desktop-agent' : 'web-agent',
        hasUnsavedChanges: i % 4 === 0,
      })
    ),
    activeProject: 'principal-ai/project-1',
    currentActivity: {
      type: 'editing',
      details: 'Working on multiple projects',
    },
  },
};

/**
 * Projects with different branches
 */
export const DifferentBranches: Story = {
  args: {
    projects: [
      createMockProject('principal-ai/control-tower', {
        branch: 'main',
        lastActivity: Date.now() - 60000,
      }),
      createMockProject('principal-ai/panel-framework', {
        branch: 'develop',
        lastActivity: Date.now() - 300000,
      }),
      createMockProject('principal-ai/industry-theme', {
        branch: 'feature/dark-mode',
        lastActivity: Date.now() - 600000,
      }),
      createMockProject('principal-ai/docs', {
        branch: 'hotfix/typo-fix',
        lastActivity: Date.now() - 900000,
      }),
    ],
    activeProject: 'principal-ai/control-tower',
  },
};

/**
 * Project with long file path
 */
export const LongFilePath: Story = {
  args: {
    projects: [
      createMockProject('principal-ai/control-tower', {
        branch: 'main',
        lastActivity: Date.now() - 60000,
        currentFile:
          'src/components/panels/presence/extensions/RepositoryPresenceExtension.ts',
        hasUnsavedChanges: true,
      }),
    ],
    activeProject: 'principal-ai/control-tower',
    currentActivity: {
      type: 'editing',
      details: 'RepositoryPresenceExtension.ts',
    },
  },
};

/**
 * Project with admin permissions
 */
export const AdminPermissions: Story = {
  args: {
    projects: [
      createMockProject('principal-ai/control-tower', {
        branch: 'main',
        lastActivity: Date.now() - 60000,
        permissions: {
          canRead: true,
          canWrite: true,
          canAdmin: true,
        },
      }),
      createMockProject('external-org/readonly-repo', {
        branch: 'main',
        lastActivity: Date.now() - 300000,
        permissions: {
          canRead: true,
          canWrite: false,
          canAdmin: false,
        },
      }),
    ],
    activeProject: 'principal-ai/control-tower',
  },
};
