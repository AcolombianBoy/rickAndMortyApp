import React, { useState, useEffect } from 'react';
import './style.css';

function Home() {
    const [characters, setCharacters] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [page, setPage] = useState(1);
    const [info, setInfo] = useState(null);
    // Nuevos estados para búsqueda y filtro
    const [searchTerm, setSearchTerm] = useState('');
    const [speciesFilter, setSpeciesFilter] = useState('all');
    useEffect(() => {
        fetchCharacters(page, searchTerm, speciesFilter);
    }, [page, searchTerm, speciesFilter]);
    const fetchCharacters = async (pageNumber, name = '', species = '') => {
        try {
        setLoading(true);
        let url = `https://rickandmortyapi.com/api/character?page=${pageNumber}`;
        
        if (name) url += `&name=${name}`;
        if (species && species !== 'all') url += `&species=${species}`;
        
        const response = await fetch(url);
        if (!response.ok) throw new Error('Error al cargar los personajes');
        const data = await response.json();
        setCharacters(data.results);
        setInfo(data.info);
        } catch (err) {
        setError(err.message);
        setCharacters([]);
        setInfo(null);
        } finally {
        setLoading(false);
        }
    };
    // Manejador para la búsqueda
    const handleSearch = (e) => {
        setSearchTerm(e.target.value);
        setPage(1); // Resetear página al buscar
    };
    // Manejador para el filtro
    const handleSpeciesFilter = (e) => {
        setSpeciesFilter(e.target.value);
        setPage(1); // Resetear página al filtrar
    };
    return (
        <div className="home-container">
            <div className="title">
                <h1>Personajes de Rick y Morty</h1>
            </div>
        <div className="filters-container">
            <input
            type="text"
            placeholder="Buscar personaje..."
            value={searchTerm}
            onChange={handleSearch}
            className="search-input"
            />
            
            <select 
            value={speciesFilter} 
            onChange={handleSpeciesFilter}
            className="species-filter"
            >
            <option value="all">Todas las especies</option>
            <option value="Human">Humano</option>
            <option value="Alien">Alien</option>
            </select>
        </div>
        {loading && <div className="loading">Cargando personajes...</div>}
        {error && <div className="error">{error}</div>}
        <div className="characters-grid">
            {characters.map((character) => (
            <div key={character.id} className="character-card">
                <img src={character.image} alt={character.name} />
                <div className="character-info">
                <h3>{character.name}</h3>
                <p>
                    <span className={`status-icon ${character.status.toLowerCase()}`}></span>
                    {character.status} - {character.species}
                </p>
                <p className="location">
                    <strong>Última ubicación:</strong>
                    <br />
                    {character.location.name}
                </p>
                </div>
            </div>
            ))}
        </div>
        {info && (
            <div className="pagination">
            <button 
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
            >
                Anterior
            </button>
            <span>Página {page} de {info.pages}</span>
            <button 
                onClick={() => setPage(page + 1)}
                disabled={page === info.pages}
            >
                Siguiente
            </button>
            </div>
        )}
        </div>
    );
}

export default Home;