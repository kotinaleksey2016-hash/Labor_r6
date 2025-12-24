// pages/About.js
const About = ({ navigateTo }) => {
    const handleBackClick = (e) => {
        e.preventDefault();
        if (navigateTo) {
            navigateTo('home');
        }
    };

    return React.createElement('div', { className: 'about-page' },
        React.createElement('button', {
            className: 'back-button',
            onClick: handleBackClick
        },
            React.createElement('i', { className: 'fas fa-arrow-left' }),
            ' Назад'
        ),

        React.createElement('div', { className: 'about-content' },
            React.createElement('div', { className: 'about-header' },
                React.createElement('div', { className: 'about-icon' },
                    React.createElement('i', { className: 'fas fa-graduation-cap' })
                ),
                React.createElement('h1', { className: 'page-title' }, 'О проекте')
            ),

            React.createElement('div', { className: 'about-card' },
                React.createElement('h2', null, 'Лабораторная работа 6'),
                React.createElement('h3', null, 'Разработка проекта'),
                React.createElement('p', null,
                    'Веб-приложение с использованием React, состоящее минимум из 3-х страниц, с использованием API.'
                ),
                React.createElement('div', { className: 'project-details' },
                    React.createElement('div', { className: 'detail-item' },
                        React.createElement('i', { className: 'fas fa-check-circle' }),
                        React.createElement('span', null, '3 и более страниц')
                    ),
                    React.createElement('div', { className: 'detail-item' },
                        React.createElement('i', { className: 'fas fa-check-circle' }),
                        React.createElement('span', null, 'Интеграция с Google Books API')
                    ),
                    React.createElement('div', { className: 'detail-item' },
                        React.createElement('i', { className: 'fas fa-check-circle' }),
                        React.createElement('span', null, 'Модульные стили')
                    ),
                    React.createElement('div', { className: 'detail-item' },
                        React.createElement('i', { className: 'fas fa-check-circle' }),
                        React.createElement('span', null, 'Компонентная архитектура')
                    ),
                    React.createElement('div', { className: 'detail-item' },
                        React.createElement('i', { className: 'fas fa-check-circle' }),
                        React.createElement('span', null, 'Адаптивный дизайн')
                    ),
                    React.createElement('div', { className: 'detail-item' },
                        React.createElement('i', { className: 'fas fa-check-circle' }),
                        React.createElement('span', null, 'Local Storage для сохранения данных')
                    )
                )
            ),

            React.createElement('div', { className: 'student-card' },
                React.createElement('div', { className: 'student-header' },
                    React.createElement('div', { className: 'student-avatar' },
                        React.createElement('i', { className: 'fas fa-user-graduate' })
                    ),
                    React.createElement('div', { className: 'student-info' },
                        React.createElement('h2', null, 'Котин Алексей Максимович'),
                        React.createElement('p', { className: 'student-group' }, 'Студент 1 курса, группа ПИ-251т')
                    )
                ),
                React.createElement('div', { className: 'student-details' },
                    React.createElement('div', { className: 'student-detail' },
                        React.createElement('i', { className: 'fas fa-university' }),
                        React.createElement('div', null,
                            React.createElement('strong', null, 'Образовательное учреждение'),
                            React.createElement('p', null, 'Омский Государственный Технический Университет (ТОП-ИТ)')
                        )
                    ),
                    React.createElement('div', { className: 'student-detail' },
                        React.createElement('i', { className: 'fas fa-code' }),
                        React.createElement('div', null,
                            React.createElement('strong', null, 'Специальность'),
                            React.createElement('p', null, 'Прикладная Информатика')
                        )
                    ),
                    React.createElement('div', { className: 'student-detail' },
                        React.createElement('i', { className: 'fas fa-calendar-alt' }),
                        React.createElement('div', null,
                            React.createElement('strong', null, 'Год разработки'),
                            React.createElement('p', null, '2025')
                        )
                    )
                )
            ),

            React.createElement('div', { className: 'project-features' },
                React.createElement('h2', null, 'Функционал приложения'),
                React.createElement('div', { className: 'features-grid' },
                    React.createElement('div', { className: 'feature-item' },
                        React.createElement('i', { className: 'fas fa-book-open' }),
                        React.createElement('h3', null, 'Поиск книг'),
                        React.createElement('p', null, 'Доступ к миллионам книг через Google Books API')
                    ),
                    React.createElement('div', { className: 'feature-item' },
                        React.createElement('i', { className: 'fas fa-bookmark' }),
                        React.createElement('h3', null, 'Личная библиотека'),
                        React.createElement('p', null, 'Создание и управление собственной коллекцией книг')
                    ),
                    React.createElement('div', { className: 'feature-item' },
                        React.createElement('i', { className: 'fas fa-chart-line' }),
                        React.createElement('h3', null, 'Отслеживание прогресса'),
                        React.createElement('p', null, 'Отметка прочитанных книг и статистика чтения')
                    )
                )
            ),

            React.createElement('div', { className: 'github-section' },
                React.createElement('h2', null, 'Исходный код'),
                React.createElement('p', null, 'Проект разработан в рамках учебной практики и демонстрирует навыки работы с React, API и современными веб-технологиями.'),
                React.createElement('button', {
                    className: 'github-button',
                    onClick: () => window.open('https://github.com/kotinaleksey2016-hash/Labor_r6', '_blank')
                },
                    React.createElement('i', { className: 'fab fa-github' }),
                    ' Посмотреть код на GitHub'
                )
            )
        )
    );
};