import React from 'react';

const Filter = ({ filterTitle, setFilterTitle, filterRating, setFilterRating }) => {
 return (
    <div className='filter-container'>
        <input
            type='text'
            placeholder='Rechercher un film...'
            value={filterTitle}
            onChange={(e) => setFilterTitle(e.target.value)} 
        />
        <div className='rating-filter'>
            <label>Note min: </label>
            <select
                value={filterRating}
                onChange={(e) => setFilterRating(Number(e.target.value))}
            >
                {[0, 1, 2, 3, 4, 5].map(num => (
                    <option key={num} value={num}>{num} ★</option>
                ))}
            </select>
        </div>
    </div>
 );
};

export default Filter;
