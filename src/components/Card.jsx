import React from 'react';
// Основной контейнер карточки
const Card = ({ children, className = '' }) => {
  return <div className={`card ${className}`}>{children}</div>;
};
// Изображение
Card.Image = ({ src, alt = 'Card image', variant = 'top' }) => {
  return <img src={src} className={`card-img-${variant}`} alt={alt} />;
};
// Тело карточки
Card.Body = ({ children, className = '' }) => {
  return <div className={`card-body ${className}`}>{children}</div>;
};
// Заголовок
Card.Title = ({ children, tag = 'h5' }) => {
  const Tag = tag;
  return <Tag className="card-title">{children}</Tag>;
};
// Подзаголовок
Card.Subtitle = ({ children }) => {
  return <h6 className="card-subtitle mb-2 text-muted">{children}</h6>;
};
// Текст
Card.Text = ({ children }) => {
  return <p className="card-text">{children}</p>;
};
// Кнопка 
Card.Button = ({ children, href = '#', variant = 'primary' }) => {
  return (
    <a href={href} className={`btn btn-${variant}`}>
      {children}
    </a>
  );
};
// Ссылка
Card.Link = ({ children, href = '#', active = false }) => {
  return (
    <a href={href} className={`card-link${active ? ' active' : ''}`}>
      {children}
    </a>
  );
};
// Заголовок карточки
Card.Header = ({ children }) => {
  return <div className="card-header">{children}</div>;
};
// Футер карточки
Card.Footer = ({ children }) => {
  return <div className="card-footer text-muted">{children}</div>;
};

export default Card;