// pages/Contacts.js
const Contacts = ({ navigateTo }) => {
    const handleBackClick = (e) => {
        e.preventDefault();
        if (navigateTo) {
            navigateTo('home');
        }
    };

    const handleEmailClick = () => {
        window.location.href = 'mailto:kotin.aleksey2016@yandex.ru';
    };

    const handlePhoneClick = () => {
        window.location.href = 'tel:+79131439218';
    };

    const handleVKClick = () => {
        window.open('https://vk.com/im?peers=-215844695', '_blank');
    };

    const handleTelegramClick = () => {
        window.open('https://t.me/Ster_OneKe', '_blank');
    };

    return React.createElement('div', { className: 'contacts-page' },
        React.createElement('button', {
            className: 'back-button',
            onClick: handleBackClick
        },
            React.createElement('i', { className: 'fas fa-arrow-left' }),
            ' Назад'
        ),

        React.createElement('div', { className: 'contacts-content' },
            React.createElement('div', { className: 'contacts-header' },
                React.createElement('div', { className: 'contacts-icon' },
                    React.createElement('i', { className: 'fas fa-address-book' })
                ),
                React.createElement('h1', { className: 'page-title' }, 'Контакты')
            ),

            React.createElement('div', { className: 'contacts-card' },
                React.createElement('div', { className: 'contact-person' },
                    React.createElement('div', { className: 'person-avatar' },
                        React.createElement('i', { className: 'fas fa-user-tie' })
                    ),
                    React.createElement('div', { className: 'person-info' },
                        React.createElement('h2', null, 'Котин Алексей'),
                        React.createElement('p', { className: 'person-title' }, 'Разработчик проекта "Книжный клуб"'),
                        React.createElement('p', { className: 'person-education' },
                            'Студент 1 курса Омского технического университета, группа ПИ-251т'
                        )
                    )
                ),

                React.createElement('div', { className: 'contact-details' },
                    React.createElement('h3', null, 'Способы связи'),
                    
                    React.createElement('div', { 
                        className: 'contact-item phone',
                        onClick: handlePhoneClick
                    },
                        React.createElement('div', { className: 'contact-icon' },
                            React.createElement('i', { className: 'fas fa-phone' })
                        ),
                        React.createElement('div', { className: 'contact-info' },
                            React.createElement('span', { className: 'contact-label' }, 'Телефон'),
                            React.createElement('span', { className: 'contact-value' }, '8 913 143 92 18')
                        ),
                        React.createElement('div', { className: 'contact-action' },
                            React.createElement('i', { className: 'fas fa-chevron-right' })
                        )
                    ),

                    React.createElement('div', { 
                        className: 'contact-item email',
                        onClick: handleEmailClick
                    },
                        React.createElement('div', { className: 'contact-icon' },
                            React.createElement('i', { className: 'fas fa-envelope' })
                        ),
                        React.createElement('div', { className: 'contact-info' },
                            React.createElement('span', { className: 'contact-label' }, 'Электронная почта'),
                            React.createElement('span', { className: 'contact-value' }, 'kotin.aleksey2016@yandex.ru')
                        ),
                        React.createElement('div', { className: 'contact-action' },
                            React.createElement('i', { className: 'fas fa-chevron-right' })
                        )
                    ),

                    React.createElement('div', { 
                        className: 'contact-item telegram',
                        onClick: handleTelegramClick
                    },
                        React.createElement('div', { className: 'contact-icon' },
                            React.createElement('i', { className: 'fab fa-telegram' })
                        ),
                        React.createElement('div', { className: 'contact-info' },
                            React.createElement('span', { className: 'contact-label' }, 'Telegram'),
                            React.createElement('span', { className: 'contact-value' }, '@Ster_OneKe')
                        ),
                        React.createElement('div', { className: 'contact-action' },
                            React.createElement('i', { className: 'fas fa-chevron-right' })
                        )
                    ),

                    React.createElement('div', { 
                        className: 'contact-item vk',
                        onClick: handleVKClick
                    },
                        React.createElement('div', { className: 'contact-icon' },
                            React.createElement('i', { className: 'fab fa-vk' })
                        ),
                        React.createElement('div', { className: 'contact-info' },
                            React.createElement('span', { className: 'contact-label' }, 'ВКонтакте'),
                            React.createElement('span', { className: 'contact-value' }, 'vk.com/im?peers=-215844695')
                        ),
                        React.createElement('div', { className: 'contact-action' },
                            React.createElement('i', { className: 'fas fa-chevron-right' })
                        )
                    )
                ),

                React.createElement('div', { className: 'contact-hours' },
                    React.createElement('h3', null, 'Время для связи'),
                    React.createElement('div', { className: 'hours-grid' },
                        React.createElement('div', { className: 'hour-item' },
                            React.createElement('span', { className: 'day' }, 'Пн-Пт'),
                            React.createElement('span', { className: 'time' }, '9:00 - 18:00')
                        ),
                        React.createElement('div', { className: 'hour-item' },
                            React.createElement('span', { className: 'day' }, 'Сб'),
                            React.createElement('span', { className: 'time' }, '10:00 - 16:00')
                        ),
                        React.createElement('div', { className: 'hour-item' },
                            React.createElement('span', { className: 'day' }, 'Вс'),
                            React.createElement('span', { className: 'time' }, 'Выходной')
                        )
                    )
                ),

                React.createElement('div', { className: 'contact-map' },
                    React.createElement('h3', null, 'Местоположение'),
                    React.createElement('div', { className: 'map-placeholder' },
                        React.createElement('i', { className: 'fas fa-map-marker-alt' }),
                        React.createElement('p', null, 'Омск, Омский политехнический университет'),
                        React.createElement('p', { className: 'map-note' }, 'Разработка ведется дистанционно')
                    )
                )
            ),

            React.createElement('div', { className: 'quick-contact' },
                React.createElement('h3', null, 'Быстрая связь'),
                React.createElement('p', null, 'Предпочитаете мгновенное общение? Используйте Telegram для быстрых ответов.'),
                React.createElement('button', {
                    className: 'telegram-button',
                    onClick: handleTelegramClick
                },
                    React.createElement('i', { className: 'fab fa-telegram' }),
                    ' Написать в Telegram'
                )
            )
        )
    );
};