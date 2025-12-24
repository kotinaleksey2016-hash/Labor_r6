// pages/Home.js
const Home = ({ navigateTo }) => {
    // Примеры популярных книг для демонстрации
    const popularBooks = [
        {
            id: 1,
            title: "Война и мир",
            author: "Лев Толстой",
            description: "Эпический роман о жизни русского общества во время Наполеоновских войн.",
            genre: "Классика"
        },
        {
            id: 2,
            title: "Преступление и наказание",
            author: "Федор Достоевский",
            description: "Философский роман о моральных дилеммах и психологии преступления.",
            genre: "Классика"
        },
        {
            id: 3,
            title: "1984",
            author: "Джордж Оруэлл",
            description: "Антиутопический роман о тоталитарном обществе и контроле над мыслями.",
            genre: "Антиутопия"
        },
        {
            id: 4,
            title: "Мастер и Маргарита",
            author: "Михаил Булгаков",
            description: "Мистический роман, сочетающий сатиру, философию и религиозные темы.",
            genre: "Классика"
        }
    ];

    // Преимущества приложения
    const features = [
        {
            icon: 'fas fa-search',
            title: 'Поиск книг',
            description: 'Находите любые книги по названию, автору или жанру с помощью Google Books API'
        },
        {
            icon: 'fas fa-bookmark',
            title: 'Личная библиотека',
            description: 'Создайте свою уникальную коллекцию прочитанных и планируемых книг'
        },
        {
            icon: 'fas fa-chart-line',
            title: 'Отслеживание прогресса',
            description: 'Отмечайте прочитанные книги и следите за своим прогрессом'
        },
        {
            icon: 'fas fa-tags',
            title: 'Категории',
            description: 'Сортируйте книги по статусу: читаю сейчас, прочитано, хочу прочитать'
        }
    ];

    // Статистика использования (примерная)
    const stats = [
        { value: '1000+', label: 'Книг в базе' },
        { value: '24/7', label: 'Доступность' },
        { value: 'Бесплатно', label: 'Стоимость' },
        { value: 'Простота', label: 'Использования' }
    ];

    // Планы подписок (ДОБАВЛЕНО ВНИЗУ)
    const subscriptionPlans = [
        {
            id: 1,
            name: "Бесплатный",
            price: "0 ₽",
            period: "навсегда",
            features: [
                "Поиск книг через API",
                "Личная библиотека до 50 книг",
                "Базовые категории",
                "Реклама в приложении"
            ],
            color: "#3498db",
            popular: false
        },
        {
            id: 2,
            name: "Премиум",
            price: "299 ₽",
            period: "в месяц",
            features: [
                "Все функции бесплатного тарифа",
                "Безлимитная библиотека",
                "Расширенная статистика",
                "Экспорт данных",
                "Без рекламы",
                "Приоритетная поддержка"
            ],
            color: "#9b59b6",
            popular: true
        },
        {
            id: 3,
            name: "Годовой",
            price: "2 999 ₽",
            period: "в год",
            features: [
                "Все функции Премиум",
                "Скидка 16%",
                "Эксклюзивные рекомендации",
                "Ранний доступ к новым функциям",
                "Персональный куратор"
            ],
            color: "#2ecc71",
            popular: false
        }
    ];

    // Промо-акции (ДОБАВЛЕНО ВНИЗУ)
    const promotions = [
        {
            id: 1,
            title: "Черная пятница",
            description: "Скидка 50% на все подписки",
            endDate: "До 30 ноября",
            color: "#e74c3c"
        },
        {
            id: 2,
            title: "Приведи друга",
            description: "Получи месяц Premium бесплатно",
            endDate: "Бессрочно",
            color: "#3498db"
        },
        {
            id: 3,
            title: "Студентам",
            description: "Специальная скидка 40%",
            endDate: "До конца семестра",
            color: "#2ecc71"
        }
    ];

    // Обработчики навигации
    const handleSearchClick = (e) => {
        e.preventDefault();
        if (navigateTo) {
            navigateTo('search');
        }
    };

    const handleLibraryClick = (e) => {
        e.preventDefault();
        if (navigateTo) {
            navigateTo('library');
        }
    };

    const handleStartNowClick = (e) => {
        e.preventDefault();
        if (navigateTo) {
            navigateTo('search');
        }
    };

    const handleSubscribe = (planId) => {
        if (planId === 1) {
            navigateTo('search');
        } else {
            alert(`Вы выбрали тариф ${subscriptionPlans.find(p => p.id === planId)?.name}. Оплата будет доступна в следующем обновлении! 💳`);
        }
    };

    return React.createElement('div', { className: 'home-page' },
        // Герой-секция
        React.createElement('div', { className: 'hero-section' },
            React.createElement('div', { className: 'hero-content' },
                React.createElement('h1', { className: 'hero-title' },
                    'Добро пожаловать в ',
                    React.createElement('span', { className: 'highlight' }, 'Книжный клуб')
                ),
                React.createElement('p', { className: 'hero-subtitle' },
                    'Место, где ваши литературные приключения обретают структуру. Ищите, сохраняйте и отслеживайте свои книги в одном приложении.'
                ),
                React.createElement('div', { className: 'hero-buttons' },
                    React.createElement('button', {
                        onClick: handleSearchClick,
                        className: 'primary-btn'
                    },
                        React.createElement('i', { className: 'fas fa-search' }),
                        ' Начать поиск книг'
                    ),
                    React.createElement('button', {
                        onClick: handleLibraryClick,
                        className: 'secondary-btn'
                    },
                        React.createElement('i', { className: 'fas fa-book' }),
                        ' Моя библиотека'
                    )
                )
            ),
            React.createElement('div', { className: 'hero-image' },
                React.createElement('i', { className: 'fas fa-book-reader' })
            )
        ),

        // Статистика
        React.createElement('div', { className: 'stats-section' },
            React.createElement('div', { className: 'stats-container' },
                stats.map((stat, index) =>
                    React.createElement('div', { key: index, className: 'stat-item' },
                        React.createElement('div', { className: 'stat-value' }, stat.value),
                        React.createElement('div', { className: 'stat-label' }, stat.label)
                    )
                )
            )
        ),      

        // Преимущества
        React.createElement('div', { className: 'features-section' },
            React.createElement('h2', { className: 'section-title' }, 'Почему наш Книжный клуб?'),
            React.createElement('div', { className: 'features-grid' },
                features.map((feature, index) => 
                    React.createElement('div', { key: index, className: 'feature-card' },
                        React.createElement('div', { className: 'feature-icon' },
                            React.createElement('i', { className: feature.icon })
                        ),
                        React.createElement('h3', null, feature.title),
                        React.createElement('p', null, feature.description)
                    )
                )
            )
        ),

        // Примеры популярных книг
        React.createElement('div', { className: 'books-preview' },
            React.createElement('h2', { className: 'section-title' }, 'Популярные классические произведения'),
            React.createElement('div', { className: 'books-list' },
                popularBooks.map(book => 
                    React.createElement('div', { key: book.id, className: 'book-preview' },
                        React.createElement('div', { className: 'book-preview-header' },
                            React.createElement('i', { className: 'fas fa-book' }),
                            React.createElement('span', { className: 'book-genre' }, book.genre)
                        ),
                        React.createElement('h3', { className: 'book-preview-title' }, book.title),
                        React.createElement('p', { className: 'book-preview-author' },
                            React.createElement('i', { className: 'fas fa-user-edit' }),
                            ' ', book.author
                        ),
                        React.createElement('p', { className: 'book-preview-description' }, book.description)
                    )
                )
            )
        ),

        // Призыв к действию
        React.createElement('div', { className: 'cta-section' },
            React.createElement('div', { className: 'cta-content' },
                React.createElement('h2', null, 'Готовы начать?'),
                React.createElement('p', null, 
                    'Создайте свою первую библиотеку уже сегодня. Это бесплатно и займет всего несколько минут.'
                ),
                React.createElement('button', {
                    onClick: handleStartNowClick,
                    className: 'cta-btn'
                },
                    React.createElement('i', { className: 'fas fa-rocket' }),
                    ' Начать сейчас'
                )
            )
        ),

        // ========== НОВЫЕ СЕКЦИИ С ПОДПИСКАМИ (ВНИЗУ) ==========

        // Раздел с тарифными планами
        React.createElement('div', { className: 'subscription-section' },
            React.createElement('h2', { className: 'section-title' }, 'Тарифные планы'),
            React.createElement('p', { className: 'section-subtitle' },
                'Выберите подходящий тариф для максимально комфортного чтения'
            ),

            React.createElement('div', { className: 'plans-container' },
                subscriptionPlans.map(plan => 
                    React.createElement('div', {
                        key: plan.id,
                        className: `plan-card ${plan.popular ? 'popular' : ''}`
                    },
                        plan.popular && React.createElement('div', { className: 'popular-badge' }, 'ПОПУЛЯРНЫЙ'),
                        
                        React.createElement('div', { className: 'plan-header' },
                            React.createElement('h3', null, plan.name),
                            React.createElement('div', { className: 'plan-price' },
                                React.createElement('span', { className: 'price' }, plan.price),
                                React.createElement('span', { className: 'period' }, `/${plan.period}`)
                            )
                        ),

                        React.createElement('ul', { className: 'plan-features' },
                            plan.features.map((feature, index) =>
                                React.createElement('li', { key: index },
                                    React.createElement('i', { className: 'fas fa-check' }),
                                    feature
                                )
                            )
                        ),

                        React.createElement('button', {
                            className: 'subscribe-btn',
                            style: { backgroundColor: plan.color },
                            onClick: () => handleSubscribe(plan.id)
                        },
                            plan.id === 1 ? 'Начать бесплатно' : 'Купить подписку'
                        )
                    )
                )
            )
        ),

        // Раздел с промо-акциями
        React.createElement('div', { className: 'promotions-section' },
            React.createElement('h2', { className: 'section-title' }, 'Акции и спецпредложения'),
            
            React.createElement('div', { className: 'promotions-grid' },
                promotions.map(promo => 
                    React.createElement('div', {
                        key: promo.id,
                        className: 'promo-card',
                        style: { 
                            background: `linear-gradient(135deg, ${promo.color}20, ${promo.color}40)`,
                            borderTop: `4px solid ${promo.color}`
                        }
                    },
                        React.createElement('div', { className: 'promo-header' },
                            React.createElement('i', { 
                                className: 'fas fa-gift',
                                style: { color: promo.color }
                            }),
                            React.createElement('h3', null, promo.title)
                        ),
                        React.createElement('p', null, promo.description),
                        React.createElement('div', { className: 'promo-footer' },
                            React.createElement('span', { className: 'end-date' }, promo.endDate),
                            React.createElement('button', {
                                className: 'promo-details-btn',
                                style: { backgroundColor: promo.color },
                                onClick: () => alert(`Подробности акции "${promo.title}"! 🎁`)
                            },
                                'Подробнее'
                            )
                        )
                    )
                )
            )
        ),

        // Баннер с призывом к подписке
        React.createElement('div', { className: 'subscribe-banner' },
            React.createElement('div', { className: 'banner-content' },
                React.createElement('div', { className: 'banner-text' },
                    React.createElement('h2', null, 'Попробуйте Premium бесплатно!'),
                    React.createElement('p', null, '14 дней полного доступа ко всем функциям без ограничений')
                ),
                React.createElement('button', {
                    className: 'trial-btn',
                    onClick: () => alert('Бесплатный пробный период активирован! 🎉 Наслаждайтесь Premium функциями 14 дней.')
                },
                    React.createElement('i', { className: 'fas fa-crown' }),
                    ' Начать пробный период'
                )
            )
        ),

        // Информация о технологии
        React.createElement('div', { className: 'tech-info' },
            React.createElement('h3', null, 'Технологии проекта'),
            React.createElement('div', { className: 'tech-stack' },
                React.createElement('div', { className: 'tech-item' },
                    React.createElement('i', { className: 'fab fa-react' }),
                    React.createElement('span', null, 'React')
                ),
                React.createElement('div', { className: 'tech-item' },
                    React.createElement('i', { className: 'fas fa-book' }),
                    React.createElement('span', null, 'Google Books API')
                ),
                React.createElement('div', { className: 'tech-item' },
                    React.createElement('i', { className: 'fas fa-mobile-alt' }),
                    React.createElement('span', null, 'Адаптивный дизайн')
                ),
                React.createElement('div', { className: 'tech-item' },
                    React.createElement('i', { className: 'fas fa-database' }),
                    React.createElement('span', null, 'Local Storage')
                )
            ),
            React.createElement('p', { className: 'lab-info' },
                'Этот проект является частью Лабораторной работы 6 по разработке на React'
            )
        )
    );
};