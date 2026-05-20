import React, { useState, useMemo } from 'react';
import Hero from './components/Hero';
import LegendCard from './components/LegendCard';
import Modal from './components/Modal';
import { legends } from './data/legends';
import './index.css';

function App() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedLegend, setSelectedLegend] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filter legends
  const filteredLegends = useMemo(() => {
    return legends.filter(legend => {
      return legend.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
             legend.shortDescription.toLowerCase().includes(searchTerm.toLowerCase());
    });
  }, [searchTerm]);

  const openModal = (legend) => {
    setSelectedLegend(legend);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    // Add small delay to clear data for animation purposes
    setTimeout(() => setSelectedLegend(null), 400);
  };

  return (
    <>
      <div className="background-container">
        <div className="bg-layer bg-forest"></div>
        <div className="bg-layer bg-fire"></div>
        <div className="bg-overlay"></div>
      </div>

      <div className="app-container">
        <Hero 
          searchTerm={searchTerm} 
          setSearchTerm={setSearchTerm} 
        />
        
        <main className="legends-grid">
          {filteredLegends.length > 0 ? (
            filteredLegends.map(legend => (
              <LegendCard 
                key={legend.id} 
                legend={legend} 
                onClick={openModal} 
              />
            ))
          ) : (
            <div style={{gridColumn: '1 / -1', textAlign: 'center', padding: '3rem', fontSize: '1.2rem', color: '#a0a0a0'}}>
              No se encontraron leyendas que coincidan con tu búsqueda.
            </div>
          )}
        </main>
      </div>

      <Modal 
        legend={selectedLegend} 
        isOpen={isModalOpen} 
        onClose={closeModal} 
      />
    </>
  );
}

export default App;
