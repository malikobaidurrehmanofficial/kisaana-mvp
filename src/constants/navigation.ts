import {
  LayoutDashboard,
  Users,
  MapPin,
  Wheat,
  Building2,
  Warehouse,
  Bell,
  FileText,
  BarChart3,
  Shield,
  Settings,
  User,
  Bot,
  ClipboardCheck,
  HelpCircle,
  Sprout,
  type LucideIcon,
} from 'lucide-react';

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  badge?: number;
  children?: Omit<NavItem, 'icon' | 'children'>[];
}

export interface NavGroup {
  title: string;
  items: NavItem[];
}

export const navigationGroups: NavGroup[] = [
  {
    title: 'Overview',
    items: [
      {
        title: 'Dashboard',
        href: '/dashboard',
        icon: LayoutDashboard,
      },
    ],
  },
  {
    title: 'Management',
    items: [
      {
        title: 'Farmers',
        href: '/farmers',
        icon: Users,
        children: [
          { title: 'All Farmers', href: '/farmers' },
          { title: 'Add Farmer', href: '/farmers/new' },
        ],
      },
      {
        title: 'Land Records',
        href: '/lands',
        icon: MapPin,
        children: [
          { title: 'All Lands', href: '/lands' },
          { title: 'Add Land', href: '/lands/new' },
          { title: 'GIS Map', href: '/lands/map' },
        ],
      },
      {
        title: 'Crop Management',
        href: '/crops',
        icon: Wheat,
        children: [
          { title: 'Expected Production', href: '/crops/expected' },
          { title: 'Actual Production', href: '/crops/actual' },
          { title: 'Harvest History', href: '/crops/history' },
        ],
      },
    ],
  },
  {
    title: 'Operations',
    items: [
      {
        title: 'Procurement',
        href: '/procurement',
        icon: Building2,
        children: [
          { title: 'Centers', href: '/procurement' },
          { title: 'Collections', href: '/procurement/collections' },
          { title: 'Receipts', href: '/procurement/receipts' },
        ],
      },
      {
        title: 'Storage',
        href: '/storage',
        icon: Warehouse,
        children: [
          { title: 'Government', href: '/storage/government' },
          { title: 'Private', href: '/storage/private' },
          { title: 'Stock Movement', href: '/storage/movements' },
        ],
      },
      {
        title: 'Alerts',
        href: '/alerts',
        icon: Bell,
        children: [
          { title: 'All Alerts', href: '/alerts' },
          { title: 'Hoarding Alerts', href: '/alerts/hoarding' },
          { title: 'Low Production', href: '/alerts/low-production' },
        ],
      },
    ],
  },
  {
    title: 'Intelligence',
    items: [
      {
        title: 'Reports',
        href: '/reports',
        icon: FileText,
        children: [
          { title: 'Farmer Reports', href: '/reports/farmers' },
          { title: 'District Reports', href: '/reports/districts' },
          { title: 'Production Reports', href: '/reports/production' },
          { title: 'Storage Reports', href: '/reports/storage' },
        ],
      },
      {
        title: 'Analytics',
        href: '/analytics',
        icon: BarChart3,
        children: [
          { title: 'Overview', href: '/analytics' },
          { title: 'Production Trends', href: '/analytics/production' },
          { title: 'District Comparison', href: '/analytics/districts' },
          { title: 'Procurement Analytics', href: '/analytics/procurement' },
        ],
      },
      {
        title: 'AI Intelligence',
        href: '/ai',
        icon: Bot,
        children: [
          { title: 'Disease Detection', href: '/ai/disease-detection' },
          { title: 'Yield Prediction', href: '/ai/yield-prediction' },
          { title: 'Smart Alerts', href: '/ai/smart-alerts' },
          { title: 'AI Assistant', href: '/ai/assistant' },
          { title: 'Weather Intelligence', href: '/ai/weather' },
          { title: 'Hoarding Detection', href: '/ai/hoarding-detection' },
        ],
      },
    ],
  },
  {
    title: 'Portals',
    items: [
      {
        title: 'Farmer Portal',
        href: '/farmer-portal',
        icon: Sprout,
        children: [
          { title: 'Dashboard', href: '/farmer-portal' },
          { title: 'My Land', href: '/farmer-portal/land' },
          { title: 'Register Crop', href: '/farmer-portal/register-crop' },
          { title: 'Documents', href: '/farmer-portal/documents' },
        ],
      },
      {
        title: 'Officer Portal',
        href: '/officer-portal',
        icon: ClipboardCheck,
        children: [
          { title: 'Dashboard', href: '/officer-portal' },
          { title: 'Verify Farmers', href: '/officer-portal/verify-farmers' },
          { title: 'Verify Land', href: '/officer-portal/verify-land' },
          { title: 'Inspection Reports', href: '/officer-portal/inspections' },
        ],
      },
    ],
  },
  {
    title: 'Administration',
    items: [
      {
        title: 'Admin',
        href: '/admin',
        icon: Shield,
        children: [
          { title: 'Users', href: '/admin/users' },
          { title: 'Roles', href: '/admin/roles' },
          { title: 'Audit Logs', href: '/admin/audit-logs' },
        ],
      },
      {
        title: 'Settings',
        href: '/settings',
        icon: Settings,
      },
      {
        title: 'Profile',
        href: '/profile',
        icon: User,
      },
      {
        title: 'Help',
        href: '/help',
        icon: HelpCircle,
      },
    ],
  },
];
