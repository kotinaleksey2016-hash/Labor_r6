// pages/MyLibrary.js
const MyLibrary = ({ library, removeFromLibrary, toggleReadStatus, toggleReadingStatus }) => {
    const [activeFilter, setActiveFilter] = React.useState('all');
    
    // Используем кликабельные статистические карточки как фильтры (убераем дублирование)
    const stats = [
        { key: 'all', label: 'Всего книг', value: library.length, icon: 'fas fa-books' },
        { key: 'read', label: 'Прочитано', value: library.filter(book => book.read).length, icon: 'fas fa-check-circle' },
        { key: 'reading', label: 'Читаю сейчас', value: library.filter(book => book.reading).length, icon: 'fas fa-book-reader' },
        { key: 'toRead', label: 'Хочу прочитать', value: library.filter(book => !book.read && !book.reading).length, icon: 'fas fa-bookmark' }
    ];

    // Фильтрация книг
    const filteredBooks = library.filter(book => {
        switch (activeFilter) {
            case 'read':
                return book.read;
            case 'reading':
                return book.reading;
            case 'toRead':
                return !book.read && !book.reading;
            case 'all':
            default:
                return true;
        }
    });

    return React.createElement('div', { className: 'library-page' },
        React.createElement('h1', { className: 'page-title' }, 'Моя библиотека'),

        // Статистические карточки как фильтры (вместо дублирующих кнопок)
        React.createElement('div', { className: 'library-stats' },
            stats.map(stat => 
                React.createElement('div', {
                    key: stat.key,
                    className: `stat-card ${activeFilter === stat.key ? 'active' : ''}`,
                    onClick: () => setActiveFilter(stat.key),
                    style: { cursor: 'pointer' }
                },
                    React.createElement('i', { 
                        className: stat.icon,
                        style: { 
                            fontSize: '2rem', 
                            marginBottom: '10px',
                            color: activeFilter === stat.key ? '#3498db' : '#666'
                        }
                    }),
                    React.createElement('span', { className: 'stat-number' }, stat.value),
                    React.createElement('span', { className: 'stat-label' }, stat.label)
                )
            )
        ),

        // Индикатор активного фильтра
        React.createElement('div', { className: 'active-filter-indicator' },
            React.createElement('h3', null,
                stats.find(s => s.key === activeFilter)?.label || 'Все книги'
            ),
            React.createElement('span', { className: 'book-count' },
                `${filteredBooks.length} книг`
            )
        ),

        filteredBooks.length > 0
            ? React.createElement('div', { className: 'books-grid' },
                filteredBooks.map(book => 
                    React.createElement(BookCard, {
                        key: book.id,
                        book: book,
                        isInLibrary: true,
                        onAddToLibrary: () => {},
                        onRemoveFromLibrary: removeFromLibrary,
                        onToggleReadStatus: toggleReadStatus,
                        onToggleReadingStatus: toggleReadingStatus
                    })
                )
            )
            : React.createElement('div', { className: 'empty-library' },
                React.createElement('i', { 
                    className: 'fas fa-book-open fa-4x',
                    style: { opacity: 0.3, marginBottom: '20px' }
                }),
                React.createElement('p', { style: { fontSize: '1.2rem', marginBottom: '10px' } },
                    activeFilter === 'all' 
                        ? 'Ваша библиотека пуста' 
                        : `Нет книг в категории "${stats.find(s => s.key === activeFilter)?.label}"`
                ),
                activeFilter !== 'all' && React.createElement('button', {
                    className: 'clear-filter-btn',
                    onClick: () => setActiveFilter('all')
                }, 
                    ' Показать все книги')
            )
    );
};