// pages/Search.js
const Search = ({ addToLibrary, library, toggleReadStatus, toggleReadingStatus }) => {
    const [searchTerm, setSearchTerm] = React.useState('');
    const [books, setBooks] = React.useState([]);
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState(null);
    const [showTips, setShowTips] = React.useState(true);
    const [selectedGenre, setSelectedGenre] = React.useState('');

    const genres = [
        'Художественная литература',
        'Фантастика',
        'Детектив',
        'Роман',
        'Научная литература',
        'Биография',
        'Поэзия'
    ];

    // В форму поиска добавь
    React.createElement('select', {
        value: selectedGenre,
        onChange: (e) => setSelectedGenre(e.target.value),
        className: 'genre-select'
    },
        React.createElement('option', { value: '' }, 'Все жанры'),
        genres.map(genre => 
            React.createElement('option', { key: genre, value: genre }, genre)
        )
    )

    const searchBooks = async (query) => {
        if (!query.trim()) return;
        
        setShowTips(false);
        setLoading(true);
        setError(null);

        try {
            const response = await fetch(
                `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&maxResults=12`
            );
            
            if (!response.ok) {
                throw new Error('Ошибка при загрузке данных');
            }

            const data = await response.json();
            
            if (data.items) {
                const formattedBooks = data.items.map(item => {
                    const libraryBook = library.find(b => b.id === item.id);
                    return {
                        id: item.id,
                        title: item.volumeInfo.title || 'Без названия',
                        authors: item.volumeInfo.authors || ['Неизвестный автор'],
                        description: item.volumeInfo.description || '',
                        imageLinks: item.volumeInfo.imageLinks || null,
                        publishedDate: item.volumeInfo.publishedDate || '',
                        categories: item.volumeInfo.categories || [],
                        pageCount: item.volumeInfo.pageCount || 0,
                        averageRating: item.volumeInfo.averageRating || 0,
                        read: libraryBook ? libraryBook.read : false,
                        reading: libraryBook ? libraryBook.reading : false
                    };
                });
                setBooks(formattedBooks);
            } else {
                setBooks([]);
            }
        } catch (err) {
            setError(err.message);
            setBooks([]);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            searchBooks(searchTerm);
        }
    };

    const handleSearchExample = (example) => {
        setSearchTerm(example);
        searchBooks(example);
    };

    const isBookInLibrary = (bookId) => {
        return library.some(book => book.id === bookId);
    };

    const popularSearches = [
        'Гарри Поттер',
        'Война и мир',
        'Достоевский',
        'фэнтези',
        'детектив',
        'научная фантастика',
        'Стивен Кинг',
        'любовный роман'
    ];

    const searchExamples = [
        { text: 'Мастер и Маргарита', desc: 'Классика русской литературы' },
        { text: '1984', desc: 'Антиутопия Джорджа Оруэлла' },
        { text: 'Маленький принц', desc: 'Философская сказка' },
        { text: 'Три товарища', desc: 'Роман о дружбе и любви' }
    ];

    return React.createElement('div', { className: 'search-page' },
        // Заголовок с описанием
        React.createElement('div', { className: 'search-header' },
            React.createElement('h1', { className: 'page-title' }, 
                React.createElement('i', { className: 'fas fa-search search-title-icon' }),
                'Поиск книг'
            ),
            React.createElement('p', { className: 'page-subtitle' }, 
                'Найдите книгу для следующего обсуждения в книжном клубе'
            )
        ),

        // Поисковая форма с расширенными возможностями
        React.createElement('form', { onSubmit: handleSubmit, className: 'search-form-container' },
            React.createElement('div', { className: 'search-input-wrapper' },
                React.createElement('i', { className: 'fas fa-search search-icon' }),
                React.createElement('input', {
                    type: 'text',
                    value: searchTerm,
                    onChange: (e) => setSearchTerm(e.target.value),
                    placeholder: 'Что вы хотите прочитать? Введите название, автора или жанр...',
                    className: 'search-input'
                }),
                searchTerm && React.createElement('button', {
                    type: 'button',
                    className: 'clear-search-btn',
                    onClick: () => setSearchTerm('')
                }, '×')
            ),
            React.createElement('button', {
                type: 'submit',
                className: 'search-btn',
                disabled: !searchTerm.trim()
            },
                'Найти книги'
            )
        ),

        // Быстрые подсказки для поиска
        React.createElement('div', { className: 'search-quick-tips' },
            React.createElement('h3', { className: 'quick-tips-title' },
                React.createElement('i', { className: 'fas fa-lightbulb' }),
                'Популярные запросы:'
            ),
            React.createElement('div', { className: 'popular-searches' },
                popularSearches.map((search, index) =>
                    React.createElement('button', {
                        key: index,
                        className: 'search-chip',
                        onClick: () => handleSearchExample(search)
                    }, search)
                )
            )
        ),

        // Примеры для поиска
        showTips && React.createElement('div', { className: 'search-examples' },
            React.createElement('h3', { className: 'examples-title' },
                React.createElement('i', { className: 'fas fa-book-open' }),
                'Попробуйте найти:'
            ),
            React.createElement('div', { className: 'examples-grid' },
                searchExamples.map((example, index) =>
                    React.createElement('div', {
                        key: index,
                        className: 'example-card',
                        onClick: () => handleSearchExample(example.text)
                    },
                        React.createElement('div', { className: 'example-content' },
                            React.createElement('h4', { className: 'example-title' }, example.text),
                            React.createElement('p', { className: 'example-desc' }, example.desc)
                        ),
                        React.createElement('i', { className: 'fas fa-arrow-right example-arrow' })
                    )
                )
            )
        ),

        // Статистика
        React.createElement('div', { className: 'search-stats' },
            React.createElement('div', { className: 'stat-item' },
                React.createElement('i', { className: 'fas fa-book' }),
                React.createElement('div', null,
                    React.createElement('span', { className: 'stat-number' }, '40M+'),
                    React.createElement('span', { className: 'stat-label' }, 'книг в базе')
                )
            ),
            React.createElement('div', { className: 'stat-item' },
                React.createElement('i', { className: 'fas fa-users' }),
                React.createElement('div', null,
                    React.createElement('span', { className: 'stat-number' }, '500+'),
                    React.createElement('span', { className: 'stat-label' }, 'обсуждений')
                )
            ),
            React.createElement('div', { className: 'stat-item' },
                React.createElement('i', { className: 'fas fa-star' }),
                React.createElement('div', null,
                    React.createElement('span', { className: 'stat-number' }, '4.8'),
                    React.createElement('span', { className: 'stat-label' }, 'средний рейтинг')
                )
            )
        ),

        // Состояния загрузки и ошибки
        error && React.createElement('div', { className: 'error-message' },
            React.createElement('i', { className: 'fas fa-exclamation-triangle error-icon' }),
            React.createElement('div', null,
                React.createElement('p', { className: 'error-title' }, 'Что-то пошло не так'),
                React.createElement('p', null, `Ошибка: ${error}`)
            )
        ),

        loading && React.createElement('div', { className: 'loading-container' },
            React.createElement('div', { className: 'book-spinner' },
                React.createElement('div', { className: 'book-cover' }),
                React.createElement('div', { className: 'book-pages' }),
                React.createElement('div', { className: 'book-spine' })
            ),
            React.createElement('p', { className: 'loading-text' }, 'Ищем лучшие книги для вас...')
        ),

        // Результаты поиска
        !loading && books.length > 0 && React.createElement('div', { className: 'search-results' },
            React.createElement('div', { className: 'results-header' },
                React.createElement('h2', { className: 'results-title' }, 
                    `Найдено ${books.length} ${books.length === 1 ? 'книга' : books.length < 5 ? 'книги' : 'книг'}`
                ),
                searchTerm && React.createElement('p', { className: 'results-query' }, 
                    `По запросу: "${searchTerm}"`
                )
            ),
            React.createElement('div', { className: 'books-grid' },
                books.map(book => 
                    React.createElement(BookCard, {
                        key: book.id,
                        book: book,
                        isInLibrary: isBookInLibrary(book.id),
                        onAddToLibrary: addToLibrary,
                        onRemoveFromLibrary: () => {},
                        onToggleReadStatus: toggleReadStatus,
                        onToggleReadingStatus: toggleReadingStatus
                    })
                )
            )
        ),

        // Сообщение, если нет результатов
        !loading && books.length === 0 && searchTerm && !showTips && React.createElement('div', { className: 'no-results' },
            React.createElement('i', { className: 'fas fa-search no-results-icon' }),
            React.createElement('div', null,
                React.createElement('h3', null, 'Книги не найдены'),
                React.createElement('p', null, 'Попробуйте изменить запрос или использовать другие ключевые слова')
            )
        )
    );
};