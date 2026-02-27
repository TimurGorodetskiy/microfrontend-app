export interface Component {
    id: string;
    name: string;
    category: string;
    description: string;
}

export interface Notification {
    type: 'info' | 'success' | 'warning' | 'error';
    title: string;
    body: string;
    timestamp?: string;
}

export interface GetComponentsData {
    components: Component[];
}

export interface GetComponentsVars {
    category?: string | null;
}

export interface AddComponentData {
    addComponent: Component;
}

export interface AddComponentVars {
    name: string;
    category: string;
    description?: string;
}