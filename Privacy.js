// pages/Privacy.js
const Privacy = ({ navigateTo }) => {
    const handleBackClick = (e) => {
        e.preventDefault();
        if (navigateTo) {
            navigateTo('home');
        }
    };

    return React.createElement('div', { className: 'privacy-page' },
        React.createElement('button', {
            className: 'back-button',
            onClick: handleBackClick
        },
            React.createElement('i', { className: 'fas fa-arrow-left' }),
            ' Назад'
        ),

        React.createElement('div', { className: 'privacy-content' },
            React.createElement('div', { className: 'privacy-header' },
                React.createElement('div', { className: 'privacy-icon' },
                    React.createElement('i', { className: 'fas fa-shield-alt' })
                ),
                React.createElement('h1', { className: 'page-title' }, 'Политика конфиденциальности')
            ),

            React.createElement('div', { className: 'privacy-card' },
                React.createElement('div', { className: 'last-updated' },
                    React.createElement('i', { className: 'fas fa-calendar' }),
                    ' Последнее обновление: 2024 год'
                ),

                React.createElement('div', { className: 'privacy-section' },
                    React.createElement('h2', null, '1. Сбор информации'),
                    React.createElement('p', null,
                        'Приложение "Книжный клуб" собирает и хранит только ту информацию, которую вы предоставляете добровольно:'
                    ),
                    React.createElement('ul', null,
                        React.createElement('li', null, 'Список книг, добавленных в вашу личную библиотеку'),
                        React.createElement('li', null, 'Статусы чтения книг (прочитано, читаю сейчас, хочу прочитать)'),
                        React.createElement('li', null, 'Данные о прогрессе чтения')
                    ),
                    React.createElement('p', null,
                        'Все данные хранятся локально в вашем браузере с использованием технологии Local Storage.'
                    )
                ),

                React.createElement('div', { className: 'privacy-section' },
                    React.createElement('h2', null, '2. Использование Google Books API'),
                    React.createElement('p', null,
                        'Для поиска книг приложение использует Google Books API. Все запросы к API выполняются напрямую с вашего устройства.'
                    ),
                    React.createElement('p', null,
                        'Мы не собираем и не храним информацию о ваших поисковых запросах.'
                    )
                ),

                React.createElement('div', { className: 'privacy-section' },
                    React.createElement('h2', null, '3. Локальное хранение данных'),
                    React.createElement('p', null,
                        'Все ваши данные (библиотека книг, настройки) хранятся исключительно на вашем устройстве в браузере.'
                    ),
                    React.createElement('p', null,
                        'Это означает, что:'
                    ),
                    React.createElement('ul', null,
                        React.createElement('li', null, 'Данные не передаются на сервер'),
                        React.createElement('li', null, 'Данные доступны только с вашего устройства'),
                        React.createElement('li', null, 'При очистке кэша браузера данные будут удалены')
                    )
                ),

                React.createElement('div', { className: 'privacy-section' },
                    React.createElement('h2', null, '4. Безопасность'),
                    React.createElement('p', null,
                        'Поскольку все данные хранятся локально, их безопасность зависит от безопасности вашего устройства.'
                    ),
                    React.createElement('p', null,
                        'Рекомендуем:'
                    ),
                    React.createElement('ul', null,
                        React.createElement('li', null, 'Не делиться доступом к своему устройству'),
                        React.createElement('li', null, 'Регулярно обновлять браузер'),
                        React.createElement('li', null, 'Использовать антивирусное ПО')
                    )
                ),

                React.createElement('div', { className: 'privacy-section' },
                    React.createElement('h2', null, '5. Контактная информация'),
                    React.createElement('p', null,
                        'Если у вас есть вопросы относительно данной политики конфиденциальности, вы можете связаться с разработчиком:'
                    ),
                    React.createElement('div', { className: 'contact-privacy' },
                        React.createElement('p', null,
                            React.createElement('strong', null, 'Разработчик: '),
                            'Котин Алексей Максимович'
                        ),
                        React.createElement('p', null,
                            React.createElement('strong', null, 'Email: '),
                            'kotin.aleksey2016@yandex.ru'
                        ),
                        React.createElement('p', null,
                            React.createElement('strong', null, 'Telegram: '),
                            '@Ster_OneKe'
                        )
                    )
                ),

                React.createElement('div', { className: 'privacy-note' },
                    React.createElement('i', { className: 'fas fa-info-circle' }),
                    React.createElement('p', null,
                        'Это учебный проект, разработанный в рамках лабораторной работы. Политика конфиденциальности носит ознакомительный характер.'
                    )
                )
            )
        )
    );
};