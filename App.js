// App.js
const App = () => {
    const [currentPage, setCurrentPage] = React.useState('home');
    const [library, setLibrary] = React.useState(() => {
        try {
            const saved = localStorage.getItem('bookLibrary');
            return saved ? JSON.parse(saved) : [];
        } catch (e) {
            console.error('Ошибка загрузки библиотеки:', e);
            return [];
        }
    });
    const [notification, setNotification] = React.useState(null);

    // Сохранение библиотеки в localStorage
    React.useEffect(() => {
        try {
            localStorage.setItem('bookLibrary', JSON.stringify(library));
        } catch (e) {
            console.error('Ошибка сохранения библиотеки:', e);
        }
    }, [library]);

    // Делаем функцию navigateTo доступной глобально
    React.useEffect(() => {
        window.navigateToGlobal = navigateTo;
        
        return () => {
            window.navigateToGlobal = null;
        };
    }, []);

    // Показать уведомление
    const showNotification = (message, type = 'success') => {
        setNotification({ message, type });
        setTimeout(() => setNotification(null), 3000);
    };

    // Навигация
    const navigateTo = (page) => {
        setCurrentPage(page);
        window.scrollTo(0, 0);
    };

    // Добавить книгу в библиотеку
    const addToLibrary = (book) => {
        if (!library.some(b => b.id === book.id)) {
            const newBook = {
                ...book,
                addedDate: new Date().toISOString(),
                read: false,
                reading: false,
                readDate: null
            };
            setLibrary([...library, newBook]);
            showNotification(`Книга "${book.title}" добавлена в библиотеку`);
        } else {
            showNotification('Эта книга уже в вашей библиотеке', 'error');
        }
    };

    // Удалить книгу из библиотеки
    const removeFromLibrary = (bookId) => {
        const bookToRemove = library.find(book => book.id === bookId);
        if (bookToRemove) {
            setLibrary(library.filter(book => book.id !== bookId));
            showNotification(`Книга "${bookToRemove.title}" удалена из библиотеки`);
        }
    };

    // Переключить статус прочтения
    const toggleReadStatus = (bookId) => {
        setLibrary(library.map(book => {
            if (book.id === bookId) {
                const updatedBook = {
                    ...book,
                    read: !book.read,
                    reading: book.read ? book.reading : false, // Если отмечаем как прочитанную, снимаем статус "читаю"
                    readDate: !book.read ? new Date().toISOString() : null
                };
                showNotification(
                    updatedBook.read 
                        ? `Книга "${book.title}" отмечена как прочитанная`
                        : `Снята отметка "Прочитана" с книги "${book.title}"`
                );
                return updatedBook;
            }
            return book;
        }));
    };

    // Переключить статус "Читаю сейчас"
    const toggleReadingStatus = (bookId) => {
        setLibrary(library.map(book => {
            if (book.id === bookId) {
                const updatedBook = {
                    ...book,
                    reading: !book.reading,
                    read: book.reading ? book.read : false // Если начинаем читать, снимаем статус "прочитана"
                };
                showNotification(
                    updatedBook.reading 
                        ? `Вы начали читать "${book.title}"`
                        : `Вы перестали читать "${book.title}"`
                );
                return updatedBook;
            }
            return book;
        }));
    };

    // Отображение текущей страницы
    const renderPage = () => {
        switch (currentPage) {
            case 'home':
                return React.createElement(Home, {
                    navigateTo: navigateTo
                });
            case 'search':
                return React.createElement(Search, {
                    addToLibrary: addToLibrary,
                    library: library,
                    toggleReadStatus: toggleReadStatus,
                    toggleReadingStatus: toggleReadingStatus
                });
            case 'library':
                return React.createElement(MyLibrary, {
                    library: library,
                    removeFromLibrary: removeFromLibrary,
                    toggleReadStatus: toggleReadStatus,
                    toggleReadingStatus: toggleReadingStatus,
                    navigateTo: navigateTo
                });
            case 'about':
                return React.createElement(About, {
                    navigateTo: navigateTo
                });
            case 'contacts':
                return React.createElement(Contacts, {
                    navigateTo: navigateTo
                });
            case 'privacy':
                return React.createElement(Privacy, {
                    navigateTo: navigateTo
                });
            default:
                return React.createElement(Home, {
                    navigateTo: navigateTo
                });
        }
    };

    return React.createElement('div', { className: 'app' },
        notification && React.createElement('div', {
            className: `notification ${notification.type}`
        }, notification.message),

        React.createElement(Header, {
            currentPage: currentPage,
            navigateTo: navigateTo
        }),

        React.createElement('main', { className: 'main-content' },
            renderPage()
        ),

        React.createElement(Footer, {
            navigateTo: navigateTo
        })
    );
};

// Инициализация приложения
ReactDOM.render(
    React.createElement(App),
    document.getElementById('root')
);