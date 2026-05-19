import { BarChart3, Bell, Compass, FolderKanban, LayoutDashboard, Settings2, UserCircle2 } from 'lucide-react';

export const mainNavItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard, shortcut: 'g d' },
  { to: '/workspaces', label: 'Workspaces', icon: Compass, shortcut: 'g w' },
  { to: '/notifications', label: 'Notifications', icon: Bell, shortcut: 'g n' },
  { to: '/profile', label: 'Profile', icon: UserCircle2, shortcut: 'g p' },
  { to: '/admin', label: 'Admin', icon: Settings2, shortcut: 'g a' }
];

export const quickActions = [
  { label: 'Open Dashboard', to: '/dashboard', icon: LayoutDashboard },
  { label: 'Browse Workspaces', to: '/workspaces', icon: Compass },
  { label: 'View Notifications', to: '/notifications', icon: Bell },
  { label: 'Open Profile', to: '/profile', icon: UserCircle2 },
  { label: 'Admin Settings', to: '/admin', icon: Settings2 },
  { label: 'Review Analytics', to: '/dashboard', icon: BarChart3 },
  { label: 'FlowSync Home', to: '/', icon: FolderKanban }
];
