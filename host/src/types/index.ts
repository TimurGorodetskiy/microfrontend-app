export interface Component {
    id:          string
    name:        string
    category:    string
    description: string
}

export interface Notification {
    type:       'info' | 'success' | 'warning' | 'error'
    title:      string
    body:       string
    timestamp?: string
}