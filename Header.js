// components/Header.js
const Header = ({ currentPage, navigateTo }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    // Функция для обработки навигации
    const handleNavigation = (page, e) => {
        if (e) e.preventDefault();
        navigateTo(page);
        setIsMobileMenuOpen(false);
    };

    // Определяем, показывать ли кнопку "На главную"
    const showHomeButton = currentPage !== 'home' && 
                          currentPage !== 'search' && 
                          currentPage !== 'library';

    // Названия страниц для отображения
    const pageTitles = {
        'home': 'Главная',
        'search': 'Поиск книг',
        'library': 'Моя библиотека',
        'about': 'О проекте',
        'contacts': 'Контакты',
        'privacy': 'Политика конфиденциальности'
    };

    // Определяем, показывать ли заголовок страницы по середине
    const showPageTitle = currentPage === 'home' || 
                         currentPage === 'search' || 
                         currentPage === 'library';

    return React.createElement('header', { className: 'header' },
        React.createElement('div', { className: 'header-content' },
            // Логотип и заголовок
            React.createElement('div', { className: 'header-left' },
                React.createElement('a', {
                    href: '#',
                    className: 'logo',
                    onClick: (e) => handleNavigation('home', e)
                },
                    React.createElement('i', { className: 'fas fa-book' }),
                    'Книжный клуб'
                ),
                
                // Заголовок текущей страницы (для мобильных) - показываем только для основных страниц
                showPageTitle && React.createElement('div', { className: 'current-page-title-mobile' },
                    pageTitles[currentPage] || 'Книжный клуб'
                )
            ),

            // Заголовок текущей страницы (для десктопа) - показываем только для основных страниц
            showPageTitle && React.createElement('div', { className: 'current-page-title' },
                pageTitles[currentPage] || 'Книжный клуб'
            ),

            // Пустой div для выравнивания, когда заголовок не показывается
            !showPageTitle && React.createElement('div', { className: 'current-page-title empty' }),

            // Основная навигация
            React.createElement('nav', { className: 'nav' },
                React.createElement('a', {
                    href: '#',
                    className: `nav-link ${currentPage === 'home' ? 'active' : ''}`,
                    onClick: (e) => handleNavigation('home', e)
                },
                    React.createElement('i', { className: 'fas fa-home' }),
                    'Главная'
                ),
                React.createElement('a', {
                    href: '#',
                    className: `nav-link ${currentPage === 'search' ? 'active' : ''}`,
                    onClick: (e) => handleNavigation('search', e)
                },
                    React.createElement('i', { className: 'fas fa-search' }),
                    'Поиск книг'
                ),
                React.createElement('a', {
                    href: '#',
                    className: `nav-link ${currentPage === 'library' ? 'active' : ''}`,
                    onClick: (e) => handleNavigation('library', e)
                },
                    React.createElement('i', { className: 'fas fa-bookmark' }),
                    'Моя библиотека'
                ),
                
                // Кнопка "На главную" для дополнительных страниц
                showHomeButton && React.createElement('a', {
                    href: '#',
                    className: 'nav-link back-to-home',
                    onClick: (e) => handleNavigation('home', e)
                },
                    React.createElement('i', { className: 'fas fa-arrow-left' }),
                    'На главную'
                )
            ),

            // Кнопка мобильного меню
            React.createElement('button', {
                className: 'mobile-menu-btn',
                onClick: toggleMobileMenu,
                'aria-label': 'Открыть меню'
            },
                isMobileMenuOpen 
                    ? React.createElement('i', { className: 'fas fa-times' })
                    : React.createElement('i', { className: 'fas fa-bars' })
            )
        ),

        // Мобильное меню
        React.createElement('div', { 
            className: `mobile-menu ${isMobileMenuOpen ? 'show' : ''}` 
        },
            React.createElement('div', { className: 'mobile-menu-header' },
                React.createElement('div', { className: 'mobile-menu-logo' },
                    React.createElement('i', { className: 'fas fa-book' }),
                    'Книжный клуб'
                ),
                React.createElement('button', {
                    className: 'mobile-menu-close',
                    onClick: toggleMobileMenu
                },
                    React.createElement('i', { className: 'fas fa-times' })
                )
            ),

            React.createElement('div', { className: 'mobile-menu-content' },
                React.createElement('div', { className: 'mobile-menu-section' },
                    React.createElement('h3', null, 'Основные разделы'),
                    React.createElement('a', {
                        href: '#',
                        className: `mobile-menu-link ${currentPage === 'home' ? 'active' : ''}`,
                        onClick: (e) => handleNavigation('home', e)
                    },
                        React.createElement('i', { className: 'fas fa-home' }),
                        'Главная'
                    ),
                    React.createElement('a', {
                        href: '#',
                        className: `mobile-menu-link ${currentPage === 'search' ? 'active' : ''}`,
                        onClick: (e) => handleNavigation('search', e)
                    },
                        React.createElement('i', { className: 'fas fa-search' }),
                        'Поиск книг'
                    ),
                    React.createElement('a', {
                        href: '#',
                        className: `mobile-menu-link ${currentPage === 'library' ? 'active' : ''}`,
                        onClick: (e) => handleNavigation('library', e)
                    },
                        React.createElement('i', { className: 'fas fa-bookmark' }),
                        'Моя библиотека'
                    )
                        
                ),

                React.createElement('div', { className: 'mobile-menu-section' },
                    React.createElement('h3', null, 'Информация'),
                    React.createElement('a', {
                        href: '#',
                        className: `mobile-menu-link ${currentPage === 'about' ? 'active' : ''}`,
                        onClick: (e) => handleNavigation('about', e)
                    },
                        React.createElement('i', { className: 'fas fa-info-circle' }),
                        'О проекте'
                    ),
                    React.createElement('a', {
                        href: '#',
                        className: `mobile-menu-link ${currentPage === 'contacts' ? 'active' : ''}`,
                        onClick: (e) => handleNavigation('contacts', e)
                    },
                        React.createElement('i', { className: 'fas fa-address-book' }),
                        'Контакты'
                    ),
                    React.createElement('a', {
                        href: '#',
                        className: `mobile-menu-link ${currentPage === 'privacy' ? 'active' : ''}`,
                        onClick: (e) => handleNavigation('privacy', e)
                    },
                        React.createElement('i', { className: 'fas fa-shield-alt' }),
                        'Политика конфиденциальности'
                    )
                ),

                // Кнопка "На главную" в мобильном меню
                showHomeButton && React.createElement('div', { className: 'mobile-menu-section' },
                    React.createElement('a', {
                        href: '#',
                        className: 'mobile-menu-link back-to-home',
                        onClick: (e) => handleNavigation('home', e)
                    },
                        React.createElement('i', { className: 'fas fa-arrow-left' }),
                        'Вернуться на главную'
                    )
                ),

                // Информация о разработчике в мобильном меню
                React.createElement('div', { className: 'mobile-menu-footer' },
                    React.createElement('p', { className: 'developer-mobile' },
                        'Разработчик: Котин Алексей',
                        React.createElement('br'),
                        'Группа: ПИ-251т, ТОП-ИТ'
                    )
                )
            )
        )
    );
};