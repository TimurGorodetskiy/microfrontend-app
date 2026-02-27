import {graphql, HttpResponse} from "msw";
import {eventBus} from '../eventBus';
import type {Component, Notification} from "../types";

const mockComponents: Component[] = [
    {id: '1', name: 'Button', category: 'ui', description: 'Кнопка с вариантами стиля'},
    {id: '2', name: 'Input', category: 'ui', description: 'Поле ввода с валидацией'},
    {id: '3', name: 'Header', category: 'layout', description: 'Шапка страницы'},
    {id: '4', name: 'Form', category: 'ui', description: 'Форма с полями'},
    {id: '5', name: 'Modal', category: 'overlay', description: 'Модальное окно'},
    {id: '6', name: 'Tooltip', category: 'overlay', description: 'Всплывающая подсказка'},
    {id: '7', name: 'Sidebar', category: 'layout', description: 'Боковая панель'},
    {id: '8', name: 'Table', category: 'data', description: 'Таблица данных'},
    {id: '9', name: 'Card', category: 'ui', description: 'Карточка контента'},
    {id: '10', name: 'Notification', category: 'feedback', description: 'Тост-уведомление'},
]

const timerMessages: Notification[] = [
    {type: 'info', title: 'Каталог обновлён', body: 'Новые компоненты доступны'},
    {type: 'success', title: 'Синхронизация Remote', body: 'Все компоненты загружены'},
    {type: 'warning', title: 'Обновление', body: 'Доступна новая версия'},
    {type: 'info', title: 'GraphQL', body: 'Запрос GetComponents выполнен'},
]

let timerIndex = 0;

setInterval(() => {
    const message = timerMessages[timerIndex % timerMessages.length];
    timerIndex++;
    eventBus.emit('notification', {
        ...message,
        timestamp: new Date().toISOString(),
    })
}, 15000);

export const handlers = [
    graphql.query('GetComponents', ({variables}) => {
        const category = variables.category as string | undefined;

        const result = category ? mockComponents.filter(mockComponent => mockComponent.category === category) : mockComponents;

        return HttpResponse.json({data: {components: result}});
    }),

    graphql.mutation('AddComponent', ({variables}) => {
        const {name, category, description} = variables as {
            name: string,
            category: string,
            description?: string,
        };

        const newItem: Component = {
            id: String(mockComponents.length + 1),
            name,category,
            description:description ?? '',
        }
        mockComponents.push(newItem);

        eventBus.emit('notification', {
            type: 'success',
            title: 'Компонет добавлен',
            body: `"${newItem.name}" добавлен в каталог`,
            timestamp: new Date().toISOString(),
        });

        return HttpResponse.json({data: {addComponent: newItem}});
    })
]
