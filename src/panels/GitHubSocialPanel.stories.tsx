import type { Meta, StoryObj } from '@storybook/react-vite';
import { GitHubSocialPanelContent } from './GitHubSocialPanel';
import { ThemeProvider } from '@principal-ade/industry-theme';
import type { SocialData, GitHubUser, UserPresence } from '../types/presence';

// Helper to create mock GitHub users
const createMockUser = (
  login: string,
  id: number,
  overrides: Partial<GitHubUser> = {}
): GitHubUser => ({
  id,
  login,
  avatar_url: `https://github.com/${login}.png`,
  url: `https://api.github.com/users/${login}`,
  html_url: `https://github.com/${login}`,
  type: 'User',
  site_admin: false,
  name: login.charAt(0).toUpperCase() + login.slice(1),
  company: null,
  location: null,
  email: null,
  bio: null,
  public_repos: 10,
  public_gists: 5,
  followers: 50,
  following: 30,
  created_at: '2020-01-01T00:00:00Z',
  updated_at: '2024-01-01T00:00:00Z',
  ...overrides,
});

// Helper to create mock presence data
const createMockPresence = (
  userId: string,
  status: 'online' | 'away' | 'offline' = 'online'
): UserPresence => ({
  userId,
  status,
  openRepositories: [],
  lastActivity: Date.now(),
  firstConnectedAt: Date.now() - 3600000,
  devices: {},
});

// Mock data sets
const mockFollowing: GitHubUser[] = [
  createMockUser('octocat', 1),
  createMockUser('torvalds', 2),
  createMockUser('gaearon', 3),
  createMockUser('sindresorhus', 4),
];

const mockFollowers: GitHubUser[] = [
  createMockUser('johndoe', 100),
  createMockUser('janedoe', 101),
  createMockUser('developer123', 102),
];

const mockOrganizations = [
  {
    login: 'facebook',
    id: 1,
    node_id: 'MDEyOk9yZ2FuaXphdGlvbjE=',
    url: 'https://api.github.com/orgs/facebook',
    repos_url: 'https://api.github.com/orgs/facebook/repos',
    events_url: 'https://api.github.com/orgs/facebook/events',
    hooks_url: 'https://api.github.com/orgs/facebook/hooks',
    issues_url: 'https://api.github.com/orgs/facebook/issues',
    members_url: 'https://api.github.com/orgs/facebook/members{/member}',
    public_members_url:
      'https://api.github.com/orgs/facebook/public_members{/member}',
    avatar_url: 'https://github.com/facebook.png',
    description: 'We are working to build community through open source technology.',
  },
  {
    login: 'vercel',
    id: 2,
    node_id: 'MDEyOk9yZ2FuaXphdGlvbjI=',
    url: 'https://api.github.com/orgs/vercel',
    repos_url: 'https://api.github.com/orgs/vercel/repos',
    events_url: 'https://api.github.com/orgs/vercel/events',
    hooks_url: 'https://api.github.com/orgs/vercel/hooks',
    issues_url: 'https://api.github.com/orgs/vercel/issues',
    members_url: 'https://api.github.com/orgs/vercel/members{/member}',
    public_members_url:
      'https://api.github.com/orgs/vercel/public_members{/member}',
    avatar_url: 'https://github.com/vercel.png',
    description: 'Develop. Preview. Ship.',
  },
];

const mockOrgMembers = new Map([
  [
    'facebook',
    [
      {
        login: 'coworker1',
        id: 200,
        node_id: 'MDQ6VXNlcjIwMA==',
        avatar_url: 'https://github.com/coworker1.png',
        gravatar_id: '',
        url: 'https://api.github.com/users/coworker1',
        html_url: 'https://github.com/coworker1',
        followers_url: 'https://api.github.com/users/coworker1/followers',
        following_url:
          'https://api.github.com/users/coworker1/following{/other_user}',
        gists_url: 'https://api.github.com/users/coworker1/gists{/gist_id}',
        starred_url:
          'https://api.github.com/users/coworker1/starred{/owner}{/repo}',
        subscriptions_url:
          'https://api.github.com/users/coworker1/subscriptions',
        organizations_url: 'https://api.github.com/users/coworker1/orgs',
        repos_url: 'https://api.github.com/users/coworker1/repos',
        events_url: 'https://api.github.com/users/coworker1/events{/privacy}',
        received_events_url:
          'https://api.github.com/users/coworker1/received_events',
        type: 'User',
        site_admin: false,
      },
      {
        login: 'coworker2',
        id: 201,
        node_id: 'MDQ6VXNlcjIwMQ==',
        avatar_url: 'https://github.com/coworker2.png',
        gravatar_id: '',
        url: 'https://api.github.com/users/coworker2',
        html_url: 'https://github.com/coworker2',
        followers_url: 'https://api.github.com/users/coworker2/followers',
        following_url:
          'https://api.github.com/users/coworker2/following{/other_user}',
        gists_url: 'https://api.github.com/users/coworker2/gists{/gist_id}',
        starred_url:
          'https://api.github.com/users/coworker2/starred{/owner}{/repo}',
        subscriptions_url:
          'https://api.github.com/users/coworker2/subscriptions',
        organizations_url: 'https://api.github.com/users/coworker2/orgs',
        repos_url: 'https://api.github.com/users/coworker2/repos',
        events_url: 'https://api.github.com/users/coworker2/events{/privacy}',
        received_events_url:
          'https://api.github.com/users/coworker2/received_events',
        type: 'User',
        site_admin: false,
      },
    ],
  ],
  [
    'vercel',
    [
      {
        login: 'coworker1',
        id: 200,
        node_id: 'MDQ6VXNlcjIwMA==',
        avatar_url: 'https://github.com/coworker1.png',
        gravatar_id: '',
        url: 'https://api.github.com/users/coworker1',
        html_url: 'https://github.com/coworker1',
        followers_url: 'https://api.github.com/users/coworker1/followers',
        following_url:
          'https://api.github.com/users/coworker1/following{/other_user}',
        gists_url: 'https://api.github.com/users/coworker1/gists{/gist_id}',
        starred_url:
          'https://api.github.com/users/coworker1/starred{/owner}{/repo}',
        subscriptions_url:
          'https://api.github.com/users/coworker1/subscriptions',
        organizations_url: 'https://api.github.com/users/coworker1/orgs',
        repos_url: 'https://api.github.com/users/coworker1/repos',
        events_url: 'https://api.github.com/users/coworker1/events{/privacy}',
        received_events_url:
          'https://api.github.com/users/coworker1/received_events',
        type: 'User',
        site_admin: false,
      },
      {
        login: 'vercel-dev',
        id: 202,
        node_id: 'MDQ6VXNlcjIwMg==',
        avatar_url: 'https://github.com/vercel-dev.png',
        gravatar_id: '',
        url: 'https://api.github.com/users/vercel-dev',
        html_url: 'https://github.com/vercel-dev',
        followers_url: 'https://api.github.com/users/vercel-dev/followers',
        following_url:
          'https://api.github.com/users/vercel-dev/following{/other_user}',
        gists_url: 'https://api.github.com/users/vercel-dev/gists{/gist_id}',
        starred_url:
          'https://api.github.com/users/vercel-dev/starred{/owner}{/repo}',
        subscriptions_url:
          'https://api.github.com/users/vercel-dev/subscriptions',
        organizations_url: 'https://api.github.com/users/vercel-dev/orgs',
        repos_url: 'https://api.github.com/users/vercel-dev/repos',
        events_url: 'https://api.github.com/users/vercel-dev/events{/privacy}',
        received_events_url:
          'https://api.github.com/users/vercel-dev/received_events',
        type: 'User',
        site_admin: false,
      },
    ],
  ],
]);

const emptySocialData: SocialData = {
  following: [],
  followers: [],
  organizations: [],
  orgMembers: new Map(),
};

const fullSocialData: SocialData = {
  following: mockFollowing,
  followers: mockFollowers,
  organizations: mockOrganizations,
  orgMembers: mockOrgMembers,
};

const mockPresenceData: UserPresence[] = [
  createMockPresence('octocat', 'online'),
  createMockPresence('coworker1', 'online'),
  createMockPresence('coworker2', 'away'),
  createMockPresence('randomuser1', 'online'),
  createMockPresence('randomuser2', 'online'),
];

const mockCurrentUser = createMockUser('currentuser', 999);

/**
 * GitHubSocialPanel displays GitHub users organized by social relationships
 * with real-time presence indicators.
 */
const meta = {
  title: 'Panels/GitHubSocialPanel',
  component: GitHubSocialPanelContent,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component:
          'Shows GitHub users organized by social relationships (co-workers, following, followers) with real-time presence indicators showing who is online, away, or offline.',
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
    isAuthenticated: {
      control: 'boolean',
      description: 'Whether the user is authenticated with GitHub',
    },
    isAuthLoading: {
      control: 'boolean',
      description: 'Whether authentication is being checked',
    },
    isLoggingIn: {
      control: 'boolean',
      description: 'Whether login is in progress',
    },
    isConnected: {
      control: 'boolean',
      description: 'Whether connected to presence server',
    },
    isVisible: {
      control: 'boolean',
      description: 'Current visibility state (online/away)',
    },
    isLoading: {
      control: 'boolean',
      description: 'Whether social data is loading',
    },
    error: {
      control: 'text',
      description: 'Error message if data failed to load',
    },
    loginError: {
      control: 'text',
      description: 'Login error message',
    },
  },
} satisfies Meta<typeof GitHubSocialPanelContent>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default state with all data loaded and user connected
 */
export const Default: Story = {
  args: {
    isAuthenticated: true,
    isConnected: true,
    isVisible: true,
    socialData: fullSocialData,
    presenceData: mockPresenceData,
    user: mockCurrentUser,
  },
};

/**
 * Not authenticated - shows login prompt
 */
export const NotAuthenticated: Story = {
  args: {
    isAuthenticated: false,
    socialData: emptySocialData,
    onLogin: async () => {
      alert('Login clicked!');
    },
  },
};

/**
 * Authentication in progress
 */
export const AuthLoading: Story = {
  args: {
    isAuthenticated: false,
    isAuthLoading: true,
    socialData: emptySocialData,
  },
};

/**
 * Login in progress
 */
export const LoggingIn: Story = {
  args: {
    isAuthenticated: false,
    isLoggingIn: true,
    socialData: emptySocialData,
  },
};

/**
 * Login error
 */
export const LoginError: Story = {
  args: {
    isAuthenticated: false,
    loginError: 'Failed to authenticate with GitHub. Please try again.',
    socialData: emptySocialData,
    onLogin: async () => {
      alert('Retrying login...');
    },
  },
};

/**
 * Loading social data
 */
export const LoadingData: Story = {
  args: {
    isAuthenticated: true,
    isLoading: true,
    socialData: emptySocialData,
    user: mockCurrentUser,
  },
};

/**
 * Error loading data
 */
export const ErrorState: Story = {
  args: {
    isAuthenticated: true,
    error: 'Failed to load social data from GitHub. Rate limit exceeded.',
    socialData: emptySocialData,
    user: mockCurrentUser,
  },
};

/**
 * Error with partial data loaded
 */
export const ErrorWithPartialData: Story = {
  args: {
    isAuthenticated: true,
    error: 'Failed to load organization members.',
    socialData: {
      ...fullSocialData,
      orgMembers: new Map(),
    },
    presenceData: mockPresenceData,
    user: mockCurrentUser,
    isConnected: true,
    isVisible: true,
  },
};

/**
 * Connected but in away mode
 */
export const AwayMode: Story = {
  args: {
    isAuthenticated: true,
    isConnected: true,
    isVisible: false,
    socialData: fullSocialData,
    presenceData: mockPresenceData,
    user: mockCurrentUser,
    onVisibilityToggle: async () => {
      alert('Toggling visibility...');
    },
  },
};

/**
 * Not connected to presence server
 */
export const NotConnected: Story = {
  args: {
    isAuthenticated: true,
    isConnected: false,
    socialData: fullSocialData,
    presenceData: [],
    user: mockCurrentUser,
  },
};

/**
 * Empty network - no followers, following, or coworkers
 */
export const EmptyNetwork: Story = {
  args: {
    isAuthenticated: true,
    isConnected: true,
    isVisible: true,
    socialData: emptySocialData,
    presenceData: [],
    user: mockCurrentUser,
  },
};

/**
 * Only following users
 */
export const OnlyFollowing: Story = {
  args: {
    isAuthenticated: true,
    isConnected: true,
    isVisible: true,
    socialData: {
      following: mockFollowing,
      followers: [],
      organizations: [],
      orgMembers: new Map(),
    },
    presenceData: [createMockPresence('octocat', 'online')],
    user: mockCurrentUser,
  },
};

/**
 * Only followers
 */
export const OnlyFollowers: Story = {
  args: {
    isAuthenticated: true,
    isConnected: true,
    isVisible: true,
    socialData: {
      following: [],
      followers: mockFollowers,
      organizations: [],
      orgMembers: new Map(),
    },
    presenceData: [createMockPresence('johndoe', 'away')],
    user: mockCurrentUser,
  },
};

/**
 * Only coworkers (organization members)
 */
export const OnlyCoworkers: Story = {
  args: {
    isAuthenticated: true,
    isConnected: true,
    isVisible: true,
    socialData: {
      following: [],
      followers: [],
      organizations: mockOrganizations,
      orgMembers: mockOrgMembers,
    },
    presenceData: [
      createMockPresence('coworker1', 'online'),
      createMockPresence('coworker2', 'offline'),
    ],
    user: mockCurrentUser,
  },
};

/**
 * With online users not in social network
 */
export const WithOtherOnlineUsers: Story = {
  args: {
    isAuthenticated: true,
    isConnected: true,
    isVisible: true,
    socialData: {
      following: [],
      followers: [],
      organizations: [],
      orgMembers: new Map(),
    },
    presenceData: [
      createMockPresence('randomuser1', 'online'),
      createMockPresence('randomuser2', 'online'),
      createMockPresence('randomuser3', 'online'),
    ],
    user: mockCurrentUser,
  },
};

/**
 * Large network with many users
 */
export const LargeNetwork: Story = {
  args: {
    isAuthenticated: true,
    isConnected: true,
    isVisible: true,
    socialData: {
      following: Array.from({ length: 50 }, (_, i) =>
        createMockUser(`following${i}`, 1000 + i)
      ),
      followers: Array.from({ length: 30 }, (_, i) =>
        createMockUser(`follower${i}`, 2000 + i)
      ),
      organizations: mockOrganizations,
      orgMembers: mockOrgMembers,
    },
    presenceData: Array.from({ length: 20 }, (_, i) =>
      createMockPresence(
        `following${i}`,
        i % 3 === 0 ? 'online' : i % 3 === 1 ? 'away' : 'offline'
      )
    ),
    user: mockCurrentUser,
  },
};

/**
 * All users online
 */
export const AllOnline: Story = {
  args: {
    isAuthenticated: true,
    isConnected: true,
    isVisible: true,
    socialData: fullSocialData,
    presenceData: [
      ...mockFollowing.map((u) => createMockPresence(u.login, 'online')),
      ...mockFollowers.map((u) => createMockPresence(u.login, 'online')),
      createMockPresence('coworker1', 'online'),
      createMockPresence('coworker2', 'online'),
    ],
    user: mockCurrentUser,
  },
};

/**
 * Mixed presence statuses
 */
export const MixedPresence: Story = {
  args: {
    isAuthenticated: true,
    isConnected: true,
    isVisible: true,
    socialData: fullSocialData,
    presenceData: [
      createMockPresence('octocat', 'online'),
      createMockPresence('torvalds', 'away'),
      createMockPresence('gaearon', 'offline'),
      createMockPresence('coworker1', 'online'),
      createMockPresence('coworker2', 'away'),
      createMockPresence('johndoe', 'offline'),
    ],
    user: mockCurrentUser,
  },
};
