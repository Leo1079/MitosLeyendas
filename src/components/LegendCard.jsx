import React from 'react';

const LegendCard = ({ legend, onClick }) => {
  return (
    <article className="legend-card" onClick={() => onClick(legend)}>
      <div className="card-content">
        <h3>{legend.title}</h3>
        <p className="legend-desc">{legend.shortDescription}</p>
        <button className="read-more-btn" onClick={(e) => {
          e.stopPropagation();
          onClick(legend);
        }}>
          Leer más
        </button>
      </div>
    </article>
  );
};

export default LegendCard;
