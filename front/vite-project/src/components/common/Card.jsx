import React from 'react';
import './Card.css';

function Card({ image, title, price, tag, description, onClick }) {
  return (
    <div className="bakery-card" onClick={onClick}>
      {/* Product Tag */}
      {tag && (
        <span className={`product-tag tag-${tag.toLowerCase() === 'best' ? 'best' : tag.toLowerCase() === 'new' ? 'new' : 'sig'}`}>
          {tag}
        </span>
      )}
      
      {/* Product Image Wrapper */}
      <div className="card-image-wrapper">
        <img src={image} alt={title} className="card-image" />
        <div className="card-overlay">
          <span className="overlay-text">상세 보기</span>
        </div>
      </div>
      
      {/* Product Info */}
      <div className="card-info">
        <h4 className="card-product-title">{title}</h4>
        {description && <p className="card-product-desc">{description}</p>}
        {price && (
          <div className="card-product-price-row">
            <span className="card-product-price">{price.toLocaleString()}원</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default Card;
