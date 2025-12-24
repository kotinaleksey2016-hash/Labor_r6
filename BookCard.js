const BookCard = ({ book, isInLibrary, onAddToLibrary, onRemoveFromLibrary, onToggleReadStatus, onToggleReadingStatus }) => {
    const [isAdding, setIsAdding] = React.useState(false);
    const [isRemoving, setIsRemoving] = React.useState(false);

    const handleAddToLibrary = () => {
        setIsAdding(true);
        onAddToLibrary(book);
        setTimeout(() => setIsAdding(false), 500);
    };

    const handleRemoveFromLibrary = () => {
        setIsRemoving(true);
        onRemoveFromLibrary(book.id);
        setTimeout(() => setIsRemoving(false), 500);
    };

    const handleToggleRead = () => {
        if (isInLibrary && onToggleReadStatus) {
            onToggleReadStatus(book.id);
        }
    };

    const handleToggleReading = () => {
        if (isInLibrary && onToggleReadingStatus) {
            onToggleReadingStatus(book.id);
        }
    };

    const authors = book.authors ? book.authors.join(', ') : 'Неизвестный автор';
    const thumbnail = book.imageLinks ? book.imageLinks.thumbnail : '';
    const isRead = book.read || false;
    const isReading = book.reading || false;

    return React.createElement('div', { 
        className: `book-card ${isRead ? 'read' : ''} ${isReading ? 'reading' : ''}`
    },
        React.createElement('div', { className: 'book-image' },
            thumbnail
                ? React.createElement('img', {
                    src: thumbnail,
                    alt: book.title,
                    onError: (e) => {
                        e.target.style.display = 'none';
                        e.target.parentNode.innerHTML = '<i class="fas fa-book fa-3x"></i>';
                    }
                })
                : React.createElement('i', { className: 'fas fa-book fa-3x' })
        ),
        React.createElement('div', { className: 'book-info' },
            React.createElement('h3', { className: 'book-title' }, book.title),
            React.createElement('p', { className: 'book-author' }, authors),
            React.createElement('p', { className: 'book-description' },
                book.description
                    ? (book.description.length > 150 
                        ? book.description.substring(0, 150) + '...' 
                        : book.description)
                    : 'Описание отсутствует'
            ),
            
            React.createElement('div', { className: 'book-actions' },
                isInLibrary
                    ? React.createElement(React.Fragment, null,
                        React.createElement('div', { className: 'status-buttons' },
                            React.createElement('button', {
                                className: `status-btn read-btn ${isRead ? 'active' : ''}`,
                                onClick: handleToggleRead,
                                title: isRead ? 'Снять отметку "Прочитана"' : 'Отметить как прочитанную'
                            },
                                React.createElement('i', { 
                                    className: `fas ${isRead ? 'fa-check-circle' : 'fa-circle'}`
                                }),
                                isRead ? ' Прочитана' : ' Прочитана'
                            ),
                            React.createElement('button', {
                                className: `status-btn reading-btn ${isReading ? 'active' : ''}`,
                                onClick: handleToggleReading,
                                title: isReading ? 'Снять отметку "Читаю сейчас"' : 'Отметить "Читаю сейчас"'
                            },
                                React.createElement('i', { 
                                    className: `fas ${isReading ? 'fa-book-reader' : 'fa-book'}`
                                }),
                                isReading ? ' Читаю' : ' Читаю'
                            )
                        ),
                        React.createElement('button', {
                            className: 'btn btn-secondary',
                            onClick: handleRemoveFromLibrary,
                            disabled: isRemoving
                        },
                            isRemoving
                                ? [React.createElement('span', { key: 'text' }, 'Удаление...')]
                                : [React.createElement('i', { 
                                    key: 'icon', 
                                    className: 'fas fa-trash'
                                }), ' Удалить']
                        )
                    )
                    : React.createElement('button', {
                        className: 'btn btn-primary',
                        onClick: handleAddToLibrary,
                        disabled: isAdding
                    },
                        isAdding
                            ? [React.createElement('span', { key: 'text' }, 'Добавление...')]
                            : [React.createElement('i', { 
                                key: 'icon', 
                                className: 'fas fa-plus'
                            }), ' В библиотеку']
                    )
            )
        )
    );
};