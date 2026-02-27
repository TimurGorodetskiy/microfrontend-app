import { useEffect, useState, useCallback } from 'react'
import { eventBus } from '../../eventBus'
import './styles.css'
import type { Notification } from '../../types'

interface Toast extends Notification {
    id: string
}

const COLORS: Record<Notification['type'], string> = {
    info:    '#6c63ff',
    success: '#43e6b5',
    warning: '#ffb347',
    error:   '#ff6584',
}

interface ToastProps extends Toast {
    onClose: (id: string) => void
}

function ToastItem({ id, type, title, body, timestamp, onClose }: ToastProps) {
    const color = COLORS[type]
    const time  = new Date(timestamp ?? Date.now()).toLocaleTimeString('ru')

    return (
        <div className="toast">
            <div className="toast__bar" style={{ background: color }} />

            <div className="toast__title">
                <span className="toast__dot" style={{ background: color }} />
                {title}
            </div>

            <div className="toast__body">{body}</div>
            <div className="toast__time">{time}</div>

            <button className="toast__close" onClick={() => onClose(id)}>
                ✕
            </button>
        </div>
    )
}

export default function NotificationManager() {
    const [toasts, setToasts] = useState<Toast[]>([])

    const remove = useCallback((id: string) => {
        setToasts(prev => prev.filter(t => t.id !== id))
    }, [])

    useEffect(() => {
        const handler = (data: Notification) => {
            const id = `${Date.now()}-${Math.random()}`
            setToasts(prev => [...prev, { ...data, id }])
            setTimeout(() => remove(id), 5000)
        }

        eventBus.on('notification', handler)
        return () => eventBus.off('notification', handler)
    }, [remove])

    return (
        <div className="notif-area">
            {toasts.map(toast => (
                <div key={toast.id} className="notif-area__item">
                    <ToastItem {...toast} onClose={remove} />
                </div>
            ))}
        </div>
    )
}