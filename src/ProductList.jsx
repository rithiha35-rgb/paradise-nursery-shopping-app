import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';

const plantsData = [
  {
    category: "Air Purifying",
    plants: [
      { name: "Snake Plant", image: "https://via.placeholder.com/150", cost: "$15" },
      { name: "Spider Plant", image: "https://via.placeholder.com/150", cost: "$12" },
      { name: "Peace Lily", image: "https://via.placeholder.com/150", cost: "$18" },
      { name: "Boston Fern", image: "https://via.placeholder.com/150", cost: "$14" },
      { name: "Aloe Vera", image: "https://via.placeholder.com/150", cost: "$10" },
      { name: "Rubber Plant", image: "https://via.placeholder.com/150", cost: "$20" }
    ]
  },
  {
    category: "Aromatic",
    plants: [
      { name: "Lavender", image: "https://via.placeholder.com/150", cost: "$15" },
      { name: "Mint", image: "https://via.placeholder.com/150", cost: "$8" },
      { name: "Rosemary", image: "https://via.placeholder.com/150", cost: "$12" },
      { name: "Jasmine", image: "https://via.placeholder.com/150", cost: "$16" },
      { name: "Basil", image: "https://via.placeholder.com/150", cost: "$10" },
      { name: "Eucalyptus", image: "https://via.placeholder.com/150", cost: "$18" }
    ]
  },
  {
    category: "Low Maintenance",
    plants: [
      { name: "ZZ Plant", image: "https://via.placeholder.com/150", cost: "$22" },
      { name: "Pothos", image: "https://via.placeholder.com/150", cost: "$10" },
      { name: "Cast Iron Plant", image: "https://via.placeholder.com/150", cost: "$25" },
      { name: "Succulent", image: "https://via.placeholder.com/150", cost: "$8" },
      { name: "Jade Plant", image: "https://via.placeholder.com/150", cost: "$14" },
      { name: "Chinese Evergreen", image: "https://via.placeholder.com/150", cost: "$19" }
    ]
  }
];

function ProductList() {
  const [showCart, setShowCart] = useState(false);
  const [addedToCart, setAddedToCart] = useState({});
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  const totalCartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
    setAddedToCart((prevState) => ({ ...prevState, [plant.name]: true }));
  };

  return (
    <div>
      <nav style={{ display: 'flex', justifyContent: 'space-between', padding: '15px', backgroundColor: '#2e7d32', color: 'white' }}>
        <h3>Paradise Nursery</h3>
        <div>
          <button onClick={() => setShowCart(false)}>Plants</button> | 
          <button onClick={() => setShowCart(true)}>Cart ({totalCartCount})</button>
        </div>
      </nav>

      {showCart ? (
        <CartItem onContinueShopping={() => setShowCart(false)} />
      ) : (
        <div style={{ padding: '20px' }}>
          {plantsData.map((cat, idx) => (
            <div key={idx}>
              <h2>{cat.category}</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px' }}>
                {cat.plants.map((plant, pIdx) => (
                  <div key={pIdx} style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>
                    <img src={plant.image} alt={plant.name} width="100" />
                    <h4>{plant.name}</h4>
                    <p>{plant.cost}</p>
                    <button 
                      disabled={addedToCart[plant.name]} 
                      onClick={() => handleAddToCart(plant)}
                    >
                      {addedToCart[plant.name] ? "Added to Cart" : "Add to Cart"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;
                                          
