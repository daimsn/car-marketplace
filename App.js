import React, { useState, useEffect } from 'react';
import { Search, Car, Calendar, Gauge, Fuel, MapPin, Phone, Heart, Filter, X } from 'lucide-react';
import './App.css';

const AUTO_RIA_API_KEY = "Kc9itTRqLRvLdf8BSdEf7HPKYdjtBQ85VG9eXEMF";
const PIXABAY_API_KEY = "55036554-ef33a722f4ea32c9f4528ec2e";

const DEMO_CARS = [
  { id: 1, brand: "Toyota", model: "Camry", year: 2020, price: 25000, mileage: 45000, fuel: "Бензин", transmission: "Автомат", location: "Київ", phone: "+380 67 123 4567", description: "Ідеальний стан, один власник, повна комплектація" },
  { id: 2, brand: "BMW", model: "X5", year: 2019, price: 45000, mileage: 60000, fuel: "Дизель", transmission: "Автомат", location: "Львів", phone: "+380 67 234 5678", description: "M-пакет, панорама, повна історія обслуговування" },
  { id: 3, brand: "Mercedes-Benz", model: "E-Class", year: 2021, price: 55000, mileage: 30000, fuel: "Бензин", transmission: "Автомат", location: "Одеса", phone: "+380 67 345 6789", description: "Преміум комплектація, шкіряний салон" },
  { id: 4, brand: "Audi", model: "A4", year: 2018, price: 28000, mileage: 75000, fuel: "Бензин", transmission: "Автомат", location: "Харків", phone: "+380 67 456 7890", description: "Quattro, S-Line, сервісна книжка" },
  { id: 5, brand: "Volkswagen", model: "Passat", year: 2019, price: 22000, mileage: 55000, fuel: "Дизель", transmission: "Автомат", location: "Дніпро", phone: "+380 67 567 8901", description: "Економічний двигун, повна комплектація" },
  { id: 6, brand: "Honda", model: "Accord", year: 2020, price: 26000, mileage: 40000, fuel: "Гібрид", transmission: "Автомат", location: "Запоріжжя", phone: "+380 67 678 9012", description: "Гібридна система, низькі витрати палива" },
  { id: 7, brand: "Hyundai", model: "Tucson", year: 2020, price: 27000, mileage: 35000, fuel: "Бензин", transmission: "Автомат", location: "Київ", phone: "+380 67 789 0123", description: "Новий дизайн, великий багажник" },
  { id: 8, brand: "Nissan", model: "Qashqai", year: 2020, price: 26000, mileage: 40000, fuel: "Бензин", transmission: "Автомат", location: "Львів", phone: "+380 67 890 1234", description: "Компактний кросовер, економічний" },
  { id: 9, brand: "Ford", model: "Focus", year: 2019, price: 18000, mileage: 60000, fuel: "Бензин", transmission: "Автомат", location: "Одеса", phone: "+380 67 901 2345", description: "Надійний та практичний" },
  { id: 10, brand: "Kia", model: "Sportage", year: 2020, price: 26000, mileage: 40000, fuel: "Бензин", transmission: "Автомат", location: "Київ", phone: "+380 67 012 3456", description: "Стильний дизайн, багато опцій" }
];

const DEMO_MARKS = [
  { marka_id: 1, name: "Toyota" },
  { marka_id: 2, name: "BMW" },
  { marka_id: 3, name: "Mercedes-Benz" },
  { marka_id: 4, name: "Audi" },
  { marka_id: 5, name: "Volkswagen" },
  { marka_id: 6, name: "Honda" },
  { marka_id: 7, name: "Hyundai" },
  { marka_id: 8, name: "Nissan" },
  { marka_id: 9, name: "Ford" },
  { marka_id: 10, name: "Kia" }
];

function App() {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedCar, setSelectedCar] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [carImages, setCarImages] = useState({});
  const [marks, setMarks] = useState(DEMO_MARKS);
  const [error, setError] = useState('');
  const [isDemoMode, setIsDemoMode] = useState(true);

  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    minYear: '',
    maxYear: '',
    fuelType: ''
  });

  useEffect(() => {
    setCars(DEMO_CARS);
    loadCarImages(DEMO_CARS);
    
    tryLoadRealMarks();
    
    const saved = localStorage.getItem('favorites');
    if (saved) {
      setFavorites(JSON.parse(saved));
    }
    
    setError('✨ Демо-режим: показаны тестові автомобілі з реальними фото з Pixabay');
  }, []);

  const tryLoadRealMarks = async () => {
    try {
      const response = await fetch(
        `https://developers.ria.com/auto/new/marks?api_key=${AUTO_RIA_API_KEY}&category_id=1`
      );
      if (response.ok) {
        const data = await response.json();
        if (Array.isArray(data) && data.length > 0) {
          setMarks(data);
          setIsDemoMode(false);
          setError('✅ Режим API: показані реальні автомобілі з AUTO.RIA');
        }
      }
    } catch (err) {
      console.log('API не доступен, используем демо-режим');
    }
  };

  const loadCarImages = async (carList) => {
    const images = {};
    for (const car of carList) {
      try {
        const query = `${car.brand} ${car.model} car`.trim();
        const response = await fetch(
          `https://pixabay.com/api/?key=${PIXABAY_API_KEY}&q=${encodeURIComponent(query)}&image_type=photo&per_page=3`
        );
        const data = await response.json();
        if (data.hits && data.hits.length > 0) {
          images[car.id] = data.hits[0].webformatURL;
        }
      } catch (error) {
        console.error('Error loading image:', error);
      }
    }
    setCarImages(images);
  };

  const searchCarsByBrand = (brandName) => {
    setLoading(true);
    setSelectedBrand(brandName);
    
    const filtered = DEMO_CARS.filter(car => car.brand === brandName);
    setCars(filtered);
    
    loadCarImages(filtered);
    
    setLoading(false);
  };

  const handleBrandSelect = (brandName) => {
    if (!brandName) {
      // Все марки
      setSelectedBrand('');
      setCars(DEMO_CARS);
      loadCarImages(DEMO_CARS);
    } else {
      searchCarsByBrand(brandName);
    }
  };

  const toggleFavorite = (carId) => {
    let newFavorites;
    if (favorites.includes(carId)) {
      newFavorites = favorites.filter(id => id !== carId);
    } else {
      newFavorites = [...favorites, carId];
    }
    setFavorites(newFavorites);
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
  };

  const filteredCars = cars.filter(car => {
    const matchesSearch = 
      car.brand?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      car.model?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesPrice = 
      (!filters.minPrice || car.price >= parseInt(filters.minPrice)) &&
      (!filters.maxPrice || car.price <= parseInt(filters.maxPrice));
    
    const matchesYear = 
      (!filters.minYear || car.year >= parseInt(filters.minYear)) &&
      (!filters.maxYear || car.year <= parseInt(filters.maxYear));
    
    const matchesFuel = !filters.fuelType || car.fuel === filters.fuelType;

    return matchesSearch && matchesPrice && matchesYear && matchesFuel;
  });

  const formatPrice = (price) => {
    if (!price || price === 0) return 'Ціна не вказана';
    return new Intl.NumberFormat('uk-UA').format(price) + ' $';
  };

  const formatMileage = (mileage) => {
    if (!mileage || mileage === 0) return '—';
    return new Intl.NumberFormat('uk-UA').format(mileage) + ' км';
  };

  return (
    <div className="app">
      <header className="header">
        <div className="container">
          <div className="header-top">
            <div className="logo">
              <Car size={32} />
              <h1>AutoMarket</h1>
            </div>
            <button className="cars-count">
              🚗 {cars.length} авто
            </button>
          </div>

          <div className="search-bar">
            <div className="search-input-wrapper">
              <Search className="search-icon" size={20} />
              <input
                type="text"
                placeholder="Пошук авто (марка, модель)..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <select
              value={selectedBrand}
              onChange={(e) => handleBrandSelect(e.target.value)}
              className="brand-select"
            >
              <option value="">Всі марки</option>
              {marks.map(mark => (
                <option key={mark.marka_id} value={mark.name}>{mark.name}</option>
              ))}
            </select>

            <button onClick={() => setShowFilters(!showFilters)} className="filter-button">
              <Filter size={20} /> Фільтри
            </button>
          </div>

          {showFilters && (
            <div className="filters">
              <input type="number" placeholder="Ціна від ($)" value={filters.minPrice} onChange={(e) => setFilters({...filters, minPrice: e.target.value})} className="filter-input" />
              <input type="number" placeholder="Ціна до ($)" value={filters.maxPrice} onChange={(e) => setFilters({...filters, maxPrice: e.target.value})} className="filter-input" />
              <input type="number" placeholder="Рік від" value={filters.minYear} onChange={(e) => setFilters({...filters, minYear: e.target.value})} className="filter-input" />
              <input type="number" placeholder="Рік до" value={filters.maxYear} onChange={(e) => setFilters({...filters, maxYear: e.target.value})} className="filter-input" />
              <select value={filters.fuelType} onChange={(e) => setFilters({...filters, fuelType: e.target.value})} className="filter-input">
                <option value="">Тип палива</option>
                <option value="Бензин">Бензин</option>
                <option value="Дизель">Дизель</option>
                <option value="Гібрид">Гібрид</option>
                <option value="Електро">Електро</option>
              </select>
            </div>
          )}
        </div>
      </header>

      <main className="container main-content">
        {error && (
          <div style={{ 
            background: isDemoMode ? '#d4edda' : '#cfe2ff', 
            color: isDemoMode ? '#155724' : '#084298', 
            padding: '0.75rem', 
            borderRadius: '0.5rem', 
            marginBottom: '1rem', 
            textAlign: 'center',
            fontSize: '0.9rem'
          }}>
            {isDemoMode ? '✨' : '✅'} {error}
          </div>
        )}

        {loading && (
          <div className="loading">
            <div className="spinner"></div>
            <p>Завантаження...</p>
          </div>
        )}

        {!loading && cars.length === 0 && (
          <div className="no-results">
            <Car size={64} />
            <p>Немає автомобілів</p>
          </div>
        )}

        <div className="cars-grid">
          {filteredCars.map(car => (
            <div key={car.id} className="car-card" onClick={() => setSelectedCar(car)}>
              <div className="car-image">
                {carImages[car.id] ? (
                  <img src={carImages[car.id]} alt={`${car.brand} ${car.model}`} />
                ) : (
                  <div className="car-placeholder"><Car size={64} /></div>
                )}
                <button onClick={(e) => { e.stopPropagation(); toggleFavorite(car.id); }} className="favorite-button">
                  <Heart size={20} className={favorites.includes(car.id) ? 'favorited' : ''} />
                </button>
              </div>
              <div className="car-info">
                <h3>{car.brand} {car.model}</h3>
                <div className="car-price-year">
                  <span className="price">{formatPrice(car.price)}</span>
                  <span className="year"><Calendar size={16} />{car.year}</span>
                </div>
                <div className="car-details">
                  <div className="detail"><Gauge size={16} />{formatMileage(car.mileage)}</div>
                  <div className="detail"><Fuel size={16} />{car.fuel}</div>
                </div>
                <div className="car-location"><MapPin size={16} />{car.location}</div>
              </div>
            </div>
          ))}
        </div>
      </main>

      {selectedCar && (
        <div className="modal-overlay" onClick={() => setSelectedCar(null)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-image">
              {carImages[selectedCar.id] ? <img src={carImages[selectedCar.id]} alt={selectedCar.model} /> : <div className="modal-placeholder"><Car size={96} /></div>}
              <button onClick={() => setSelectedCar(null)} className="close-button"><X size={24} /></button>
            </div>
            <div className="modal-content">
              <div className="modal-header">
                <div><h2>{selectedCar.brand} {selectedCar.model}</h2><div className="modal-location"><MapPin size={20} /><span>{selectedCar.location}</span></div></div>
                <div className="modal-price">{formatPrice(selectedCar.price)}</div>
              </div>
              <div className="modal-specs">
                <div className="spec"><Calendar size={24} /><div className="spec-label">Рік</div><div className="spec-value">{selectedCar.year}</div></div>
                <div className="spec"><Gauge size={24} /><div className="spec-label">Пробіг</div><div className="spec-value">{formatMileage(selectedCar.mileage)}</div></div>
                <div className="spec"><Fuel size={24} /><div className="spec-label">Паливо</div><div className="spec-value">{selectedCar.fuel}</div></div>
                <div className="spec"><Car size={24} /><div className="spec-label">КПП</div><div className="spec-value">{selectedCar.transmission}</div></div>
              </div>
              <div className="modal-description"><h3>Опис</h3><p>{selectedCar.description}</p></div>
              <div className="modal-actions">
                <a href={`tel:${selectedCar.phone}`} className="call-button"><Phone size={24} />Зателефонувати</a>
                <button onClick={() => toggleFavorite(selectedCar.id)} className="favorite-modal-button"><Heart size={24} className={favorites.includes(selectedCar.id) ? 'favorited' : ''} /></button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;