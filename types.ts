
export enum ViewState {
    DASHBOARD = 'DASHBOARD',
    HR = 'HR',
    PROJECTS = 'PROJECTS',
    SALES = 'SALES',
    CUSTOMERS = 'CUSTOMERS',
    INVENTORY = 'INVENTORY',
    MAINTENANCE = 'MAINTENANCE',
    ACCOUNTING = 'ACCOUNTING',
    LEGAL = 'LEGAL'
}

export type Language = 'ar' | 'en';

export interface User {
    id: string;
    username: string;
    name: string;
    role: string;
    avatar: string;
}

export interface Employee {
    id: string;
    name: string;
    role: string;
    department: string;
    status: 'Active' | 'On Leave' | 'Terminated';
    rating: number;
    projectsCount: number;
}

export interface Project {
    id: string;
    name: string;
    client: string;
    status: 'Planning' | 'In Progress' | 'Completed' | 'On Hold';
    progress: number;
    budget: number;
    deadline: string;
}

export interface Sale {
    id: string;
    customer: string;
    amount: number;
    date: string;
    status: 'Paid' | 'Pending' | 'Overdue';
}

export interface InventoryItem {
    id: string;
    name: string;
    category: string;
    stock: number;
    location: string;
    status: 'In Stock' | 'Low Stock' | 'Out of Stock';
}

export interface Ticket {
    id: string;
    customer: string;
    subject: string;
    priority: 'High' | 'Medium' | 'Low';
    status: 'Open' | 'In Progress' | 'Resolved';
    date: string;
}

export interface MaintenanceRequest {
    id: string;
    device: string;
    issue: string;
    technician: string;
    status: 'Pending' | 'In Repair' | 'Completed';
    cost: number;
}
