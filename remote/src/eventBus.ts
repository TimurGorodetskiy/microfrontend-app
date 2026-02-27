import mitt, {Emitter} from 'mitt';
import type {Notification} from "./types";

type Events = {
    notification: Notification;
}

declare global {
    interface Window {
        __eventBus?:  Emitter<Events>;
    }
}

if(!window.__eventBus) {
    window.__eventBus = mitt<Events>()
}

export const eventBus = window.__eventBus