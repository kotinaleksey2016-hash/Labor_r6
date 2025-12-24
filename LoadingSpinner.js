const LoadingSpinner = ({ message = 'Загрузка...' }) => {
    return React.createElement('div', { className: 'loading' },
        React.createElement('div', { className: 'spinner' }),
        React.createElement('p', null, message)
    );
};