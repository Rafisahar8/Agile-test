import React, { useState, useEffect } from 'react';
import './App.css';
import data from './data.json';

function App() {

  // State untuk menyimpan semua data makanan
  const [foods, setFoods] = useState([]);

  // State untuk menyimpan makanan yang sedang dipilih (untuk modal)
  const [selectedFood, setSelectedFood] = useState(null);

  // useEffect dijalankan saat pertama kali aplikasi dirender
  useEffect(() => {
    // Mengisi state foods dengan data JSON
    setFoods(data);
  }, []);

  // Fungsi saat user mengklik salah satu makanan
  const handleFoodClick = (food) => {
    setSelectedFood(food); 
  };

  // Fungsi untuk menutup modal
  const closeModal = () => {
    setSelectedFood(null); 
  };

  return (
    <div className="App"> 

      <header className="App-header"> 
        <h1>Daftar Makanan Indonesia</h1>
        <p>Jelajahi berbagai makanan khas Indonesia dengan detailnya.</p>
      </header>

      <main className="food-list"> 

        {foods.map((food) => (  // Loop untuk menampilkan semua makanan
          <div
            key={food.id} //  list item React
            className="food-card"
            onClick={() => handleFoodClick(food)} // Klik card → buka modal
          >
            <img
              src={food.image}
              alt={food.name}
              className="food-image"
            />
            <h2>{food.name}</h2> 
            <p>{food.description}</p>
          </div>
        ))}

      </main>

      {selectedFood && (
        <div className="modal" onClick={closeModal}> 

          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()} 
          >
            <span className="close" onClick={closeModal}>
              &times; 
            </span>

            <h2>{selectedFood.name}</h2> 
            
            <img
              src={selectedFood.image}
              alt={selectedFood.name}
              className="modal-image"
            />

            <p>
              <strong>Deskripsi:</strong> {selectedFood.description}
            </p>

            <p>
              <strong>Bahan:</strong> {selectedFood.ingredients.join(', ')}
            </p>

            <p>
              <strong>Asal:</strong> {selectedFood.origin}
            </p>

          </div>
        </div>
      )}

    </div>
  );
}

export default App; 
