// components/Footer.js
const Footer = ({ navigateTo }) => {
    // Функция для обработки навигации
    const handleNavigation = (page, e) => {
        if (e) e.preventDefault();
        if (navigateTo && typeof navigateTo === 'function') {
            navigateTo(page);
        } else {
            console.error('Функция navigateTo не доступна');
        }
    };

    return React.createElement('footer', { className: 'footer' },
        React.createElement('div', { className: 'footer-content' },
            React.createElement('div', { className: 'footer-main' },
                React.createElement('div', { className: 'footer-logo' },
                    React.createElement('i', { className: 'fas fa-book' }),
                    React.createElement('span', null, 'Книжный клуб')
                ),
                React.createElement('p', { className: 'footer-description' },
                    'Ваш личный помощник в мире литературы. Создавайте библиотеки, отслеживайте прогресс и открывайте новые книги.'
                ),
                React.createElement('div', { className: 'footer-social' },
                    React.createElement('a', {
                        href: 'https://vk.com/im?peers=-215844695',
                        target: '_blank',
                        rel: 'noopener noreferrer',
                        className: 'social-link'
                    },
                        React.createElement('i', { className: 'fab fa-vk' })
                    ),
                    React.createElement('a', {
                        href: 'https://t.me/Ster_OneKe',
                        target: '_blank',
                        rel: 'noopener noreferrer',
                        className: 'social-link'
                    },
                        React.createElement('i', { className: 'fab fa-telegram' })
                    ),
                    React.createElement('a', {
                        href: 'mailto:kotin.aleksey2016@yandex.ru',
                        className: 'social-link'
                    },
                        React.createElement('i', { className: 'fas fa-envelope' })
                    )
                )
            ),

            React.createElement('div', { className: 'footer-links-section' },
                React.createElement('div', { className: 'footer-column' },
                    React.createElement('h4', null, 'Навигация'),
                    React.createElement('button', {
                        onClick: (e) => handleNavigation('home', e),
                        className: 'footer-link'
                    },
                        React.createElement('i', { className: 'fas fa-home' }),
                        ' Главная'
                    ),
                    React.createElement('button', {
                        onClick: (e) => handleNavigation('search', e),
                        className: 'footer-link'
                    },
                        React.createElement('i', { className: 'fas fa-search' }),
                        ' Поиск книг'
                    ),
                    React.createElement('button', {
                        onClick: (e) => handleNavigation('library', e),
                        className: 'footer-link'
                    },
                        React.createElement('i', { className: 'fas fa-bookmark' }),
                        ' Моя библиотека'
                    )
                ),
                React.createElement('div', { className: 'footer-column' },
                    React.createElement('h4', null, 'Информация'),
                    React.createElement('button', {
                        onClick: (e) => handleNavigation('about', e),
                        className: 'footer-link'
                    },
                        React.createElement('i', { className: 'fas fa-info-circle' }),
                        ' О проекте'
                    ),
                    React.createElement('button', {
                        onClick: (e) => handleNavigation('contacts', e),
                        className: 'footer-link'
                    },
                        React.createElement('i', { className: 'fas fa-address-book' }),
                        ' Контакты'
                    ),
                    React.createElement('button', {
                        onClick: (e) => handleNavigation('privacy', e),
                        className: 'footer-link'
                    },
                        React.createElement('i', { className: 'fas fa-shield-alt' }),
                        ' Политика конфиденциальности'
                    )
                ),
                React.createElement('div', { className: 'footer-column' },
                    React.createElement('h4', null, 'Технологии'),
                    React.createElement('div', { className: 'tech-tags' },
                        React.createElement('span', { className: 'tech-tag' }, 'React'),
                        React.createElement('span', { className: 'tech-tag' }, 'Google Books API'),
                        React.createElement('span', { className: 'tech-tag' }, 'LocalStorage'),
                        React.createElement('span', { className: 'tech-tag' }, 'CSS3')
                    )
                )
            )
        ),

        React.createElement('div', { className: 'footer-bottom' },
            React.createElement('div', { className: 'footer-bottom-content' },
                React.createElement('p', { className: 'copyright' },
                    '© 2025 Книжный клуб (ОмГТУ). Проектная работа.'
                ),
                React.createElement('p', { className: 'developer-info' },
                    'Разработано студентом 1 курса Котин Алексей Максимович (ПИ-251т)'
                )
            )
        )
    );
};