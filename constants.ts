
import { Employee, Project, Sale, InventoryItem, Ticket, MaintenanceRequest } from './types';
import { 
    LayoutDashboard, 
    Users, 
    Briefcase, 
    ShoppingCart, 
    Headphones, 
    Package, 
    Wrench, 
    Calculator,
    Shield
} from 'lucide-react';

export const TRANSLATIONS = {
    ar: {
        loginTitle: 'تسجيل الدخول',
        username: 'اسم المستخدم',
        password: 'كلمة المرور',
        loginBtn: 'دخول',
        welcome: 'مرحباً بعودتك',
        logout: 'تسجيل خروج',
        search: 'بحث...',
        generalSearch: 'بحث عام...',
        notifications: 'الإشعارات',
        viewProfile: 'الملف الشخصي',
        
        // Menu
        dashboard: 'لوحة التحكم',
        hr: 'الموارد البشرية',
        projects: 'المشاريع',
        sales: 'المبيعات',
        customers: 'خدمة العملاء',
        inventory: 'المخازن',
        maintenance: 'الصيانة',
        accounting: 'المحاسبة',
        legal: 'الشئون القانونية',

        // Dashboard
        totalRevenue: 'إجمالي الإيرادات',
        activeProjects: 'المشاريع النشطة',
        inventoryAlerts: 'تنبيهات المخزون',
        activeTickets: 'تذاكر الدعم',
        revenueAnalysis: 'تحليل الإيرادات',
        projectStatus: 'حالة المشاريع',
        recentProjects: 'أحدث المشاريع',
        recentInvoices: 'أحدث الفواتير',
        viewAll: 'عرض الكل',
        
        // Common
        status: 'الحالة',
        actions: 'إجراءات',
        date: 'التاريخ',
        amount: 'المبلغ',
        client: 'العميل',
        
        // Statuses
        completed: 'مكتمل',
        inProgress: 'قيد التنفيذ',
        planning: 'تخطيط',
        onHold: 'معلق',
        paid: 'مدفوع',
        pending: 'معلق',
        overdue: 'متأخر',
        active: 'نشط',
        onLeave: 'أجازة',
        inStock: 'متوفر',
        lowStock: 'منخفض',
        outOfStock: 'نفذت الكمية',
    },
    en: {
        loginTitle: 'Login',
        username: 'Username',
        password: 'Password',
        loginBtn: 'Sign In',
        welcome: 'Welcome Back',
        logout: 'Logout',
        search: 'Search...',
        generalSearch: 'General search...',
        notifications: 'Notifications',
        viewProfile: 'View Profile',

        // Menu
        dashboard: 'Dashboard',
        hr: 'HR',
        projects: 'Projects',
        sales: 'Sales',
        customers: 'Customers',
        inventory: 'Inventory',
        maintenance: 'Maintenance',
        accounting: 'Accounting',
        legal: 'Legal',

        // Dashboard
        totalRevenue: 'Total Revenue',
        activeProjects: 'Active Projects',
        inventoryAlerts: 'Stock Alerts',
        activeTickets: 'Active Tickets',
        revenueAnalysis: 'Revenue Analysis',
        projectStatus: 'Project Status',
        recentProjects: 'Recent Projects',
        recentInvoices: 'Recent Invoices',
        viewAll: 'View All',

        // Common
        status: 'Status',
        actions: 'Actions',
        date: 'Date',
        amount: 'Amount',
        client: 'Client',

        // Statuses
        completed: 'Completed',
        inProgress: 'In Progress',
        planning: 'Planning',
        onHold: 'On Hold',
        paid: 'Paid',
        pending: 'Pending',
        overdue: 'Overdue',
        active: 'Active',
        onLeave: 'On Leave',
        inStock: 'In Stock',
        lowStock: 'Low Stock',
        outOfStock: 'Out of Stock',
    }
};

export const MENU_ITEMS = [
    { id: 'DASHBOARD', labelKey: 'dashboard', icon: LayoutDashboard },
    { id: 'HR', labelKey: 'hr', icon: Users },
    { id: 'PROJECTS', labelKey: 'projects', icon: Briefcase },
    { id: 'SALES', labelKey: 'sales', icon: ShoppingCart },
    { id: 'CUSTOMERS', labelKey: 'customers', icon: Headphones },
    { id: 'INVENTORY', labelKey: 'inventory', icon: Package },
    { id: 'MAINTENANCE', labelKey: 'maintenance', icon: Wrench },
    { id: 'ACCOUNTING', labelKey: 'accounting', icon: Calculator },
    { id: 'LEGAL', labelKey: 'legal', icon: Shield },
];

export const MOCK_EMPLOYEES: Employee[] = [
    { id: 'E001', name: 'Ahmed Mohamed', role: 'Project Manager', department: 'Engineering', status: 'Active', rating: 4.8, projectsCount: 5 },
    { id: 'E002', name: 'Sara Ali', role: 'UI Designer', department: 'Design', status: 'Active', rating: 4.9, projectsCount: 3 },
    { id: 'E003', name: 'Kareem Mahmoud', role: 'Frontend Dev', department: 'Development', status: 'On Leave', rating: 4.5, projectsCount: 2 },
    { id: 'E004', name: 'Mona Hassan', role: 'Sales Rep', department: 'Sales', status: 'Active', rating: 4.7, projectsCount: 0 },
    { id: 'E005', name: 'Omar Khaled', role: 'Technician', department: 'Maintenance', status: 'Active', rating: 4.2, projectsCount: 8 },
];

export const MOCK_PROJECTS: Project[] = [
    { id: 'P101', name: 'E-Commerce Platform', client: 'Al-Noor Co', status: 'In Progress', progress: 65, budget: 150000, deadline: '2024-06-30' },
    { id: 'P102', name: 'WMS System', client: 'Al-Amal Factory', status: 'Completed', progress: 100, budget: 85000, deadline: '2024-04-15' },
    { id: 'P103', name: 'Delivery App', client: 'Quick Rest.', status: 'Planning', progress: 15, budget: 200000, deadline: '2024-09-01' },
    { id: 'P104', name: 'Server Maintenance', client: 'Future Bank', status: 'On Hold', progress: 40, budget: 45000, deadline: '2024-05-20' },
];

export const MOCK_SALES: Sale[] = [
    { id: 'INV-001', customer: 'Al-Noor Co', amount: 50000, date: '2024-05-01', status: 'Paid' },
    { id: 'INV-002', customer: 'Al-Amal Factory', amount: 25000, date: '2024-05-03', status: 'Pending' },
    { id: 'INV-003', customer: 'Individual Client', amount: 1500, date: '2024-05-05', status: 'Paid' },
    { id: 'INV-004', customer: 'Tech Foundation', amount: 12000, date: '2024-04-28', status: 'Overdue' },
];

export const MOCK_INVENTORY: InventoryItem[] = [
    { id: 'ITM-01', name: 'Laptop Dell XPS', category: 'Computers', stock: 12, location: 'Cairo WH', status: 'In Stock' },
    { id: 'ITM-02', name: 'Server Rack Unit', category: 'Network', stock: 2, location: 'Giza WH', status: 'Low Stock' },
    { id: 'ITM-03', name: 'Cisco Switch', category: 'Network', stock: 0, location: 'Alex WH', status: 'Out of Stock' },
    { id: 'ITM-04', name: 'Monitor LG 27"', category: 'Screens', stock: 45, location: 'Cairo WH', status: 'In Stock' },
];

export const MOCK_TICKETS: Ticket[] = [
    { id: 'T-101', customer: 'Mohamed Ahmed', subject: 'Device not turning on', priority: 'High', status: 'Open', date: '2024-05-10' },
    { id: 'T-102', customer: 'Smart Systems', subject: 'Software License update', priority: 'Medium', status: 'In Progress', date: '2024-05-09' },
    { id: 'T-103', customer: 'Sara Youssef', subject: 'Inquiry about warranty', priority: 'Low', status: 'Resolved', date: '2024-05-08' },
];

export const MOCK_MAINTENANCE: MaintenanceRequest[] = [
    { id: 'M-501', device: 'Sony Smart TV', issue: 'Screen flicker', technician: 'Omar Khaled', status: 'In Repair', cost: 1500 },
    { id: 'M-502', device: 'PlayStation 5', issue: 'Overheating', technician: 'Omar Khaled', status: 'Pending', cost: 800 },
    { id: 'M-503', device: 'HP Laser Printer', issue: 'Paper Jam', technician: 'Ali Hassan', status: 'Completed', cost: 450 },
];
