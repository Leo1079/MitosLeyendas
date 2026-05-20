import React from 'react';

const Hero = ({ searchTerm, setSearchTerm }) => {
  return (
    <section className="hero">
      <h1>Mitos y Leyendas: Antología interactiva del Mayo de las Letras</h1>
      <p>Escuela Secundaria de Nueva Esperanza, Ciclo Básico A & B</p>
      
      <div className="search-container">
        <input 
          type="text" 
          className="search-input" 
          placeholder="Busca un mito o leyenda..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
    </section>
  );
};

export default Hero;
