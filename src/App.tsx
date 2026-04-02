/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ShoppingCart, X, Plus, Minus, Trash2 } from 'lucide-react';

type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
};

type CartItem = Product & { quantity: number };

const PRODUCTS: Product[] = [
  {
    id: '1',
    name: '4-pack',
    description: 'Set van 4 hoogwaardige leren onderzetters.',
    price: 3.50,
    image: './4pack.png'
  },
  {
    id: '2',
    name: '6-pack',
    description: 'Set van 6 hoogwaardige leren onderzetters.',
    price: 5.00,
    image: './6pack.png'
  },
  {
    id: '3',
    name: '8-pack',
    description: 'Set van 8 hoogwaardige leren onderzetters.',
    price: 6.50,
    image: './8pack.png'
  },
  {
    id: '4',
    name: 'Beroemde gebouwen 4-pack',
    description: 'Set van 4 onderzetters met unieke gravures van beroemde gebouwen.',
    price: 4.00,
    image: './gebouwen.png'
  }
];

export default function App() {
  const currentYear = new Date().getFullYear();
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    const email = 'leren-lagen@hotmail.com';
    const subject = encodeURIComponent('Nieuwe bestelling - Leren Lagen');
    
    let bodyText = 'Hallo Leren Lagen,\n\nIk wil graag de volgende bestelling plaatsen:\n\n';
    cart.forEach(item => {
      bodyText += `- ${item.quantity}x ${item.name} (€${(item.price * item.quantity).toFixed(2).replace('.', ',')})\n`;
    });
    bodyText += `\nTotaalbedrag: €${cartTotal.toFixed(2).replace('.', ',')}\n\n`;
    bodyText += 'Mijn gegevens voor de verzending:\nNaam: \nStraat en huisnummer: \nPostcode en Woonplaats: \n\n';
    bodyText += 'Keuze opdruk (Logo / Slogan / Combinatie): \n\nGroeten,';
    
    const body = encodeURIComponent(bodyText);
    window.location.href = `mailto:${email}?subject=${subject}&body=${body}`;
  };

  return (
    <>
      <header>
        <div className="header-content">
          <div className="brand-container">
            <img 
              src="./logo.png" 
              alt="Leren Lagen Logo" 
              referrerPolicy="no-referrer"
            />
            <div className="brand-text">
              <h1>Leren Lagen</h1>
              <p>Geef je glas een podium</p>
            </div>
          </div>
          <button className="cart-toggle" onClick={() => setIsCartOpen(true)}>
            <ShoppingCart size={24} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </button>
        </div>

        <nav>
          <a href="#home">Home</a>
          <a href="#producten">Producten</a>
          <a href="#over">Over ons</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <h1>Duurzame onderzetters van afvalleer</h1>
          <p>Hoogwaardig leer krijgt een tweede leven in stijlvolle designs.</p>
          <a href="#producten" className="btn">Bekijk collectie</a>
        </section>

        <section className="section" id="producten">
          <h2>Onze producten</h2>

          <div className="products">
            {PRODUCTS.map(product => (
              <div className="product" key={product.id}>
                <img 
                  src={product.image} 
                  alt={`Leren Lagen ${product.name} onderzetters`} 
                  referrerPolicy="no-referrer"
                />
                <h3>{product.name}</h3>
                <p>{product.description}</p>
                <div className="product-price">€{product.price.toFixed(2).replace('.', ',')}</div>
                <button className="btn add-to-cart-btn" onClick={() => addToCart(product)}>
                  In winkelwagen
                </button>
              </div>
            ))}
          </div>
          
          <div style={{ textAlign: 'center', fontSize: '0.85rem', color: '#666', marginTop: '30px', fontStyle: 'italic', lineHeight: '1.6' }}>
            <p>* Geef in je e-mail aan of je de onderzetters met ons <strong>logo</strong> of met onze <strong>slogan</strong> wilt (combineren is mogelijk!).</p>
            <p>* Let op: Na het plaatsen van je bestelling via e-mail ontvang je van ons een reactie met een betaalverzoek. Pas nadat de betaling is voldaan, wordt je bestelling definitief verwerkt en verzonden.</p>
          </div>
        </section>

        <section className="section about" id="over">
          <h2>Over Leren Lagen</h2>
          <p>
            Bij Leren Lagen geloven we in duurzaamheid en kwaliteit. Onze onderzetters worden gemaakt van restleer dat anders verloren zou gaan. 
            Door vakmanschap en oog voor detail creëren wij producten die niet alleen mooi zijn, maar ook bijdragen aan een betere wereld.
          </p>
        </section>

        <section className="section" id="contact">
          <div className="contact">
            <h2>Contact</h2>
            <p>
              Ben je geïnteresseerd in grotere hoeveelheden voor bijvoorbeeld je bedrijf of heb je vragen?<br /><br />
              <strong>Email:</strong> <a href="mailto:leren-lagen@hotmail.com" style={{ color: '#2c5282' }}>leren-lagen@hotmail.com</a> <br />
              <strong>Telefoon:</strong> <a href="tel:0628738245" style={{ color: '#2c5282' }}>06 28 73 82 45</a> <br />
              <strong>Instagram:</strong> <a href="#" style={{ color: '#2c5282' }}>@lerenlagen</a>
            </p>
          </div>
        </section>
      </main>

      <footer>
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px', marginBottom: '10px' }}>
          <img src="./logo.png" alt="Leren Lagen Logo" referrerPolicy="no-referrer" style={{ width: '50px', height: '50px', borderRadius: '50%' }} />
        </div>
        <p>&copy; <span id="year">{currentYear}</span> Leren Lagen - Alle rechten voorbehouden</p>
      </footer>

      {/* Cart Sidebar */}
      {isCartOpen && <div className="cart-overlay" onClick={() => setIsCartOpen(false)}></div>}
      <div className={`cart-sidebar ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img src="./logo.png" alt="Leren Lagen Logo" referrerPolicy="no-referrer" style={{ width: '30px', height: '30px', borderRadius: '50%' }} />
            <h2>Winkelwagen</h2>
          </div>
          <button className="close-cart" onClick={() => setIsCartOpen(false)}>
            <X size={24} />
          </button>
        </div>
        
        <div className="cart-items">
          {cart.length === 0 ? (
            <p className="empty-cart">Je winkelwagen is leeg.</p>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} referrerPolicy="no-referrer" />
                <div className="cart-item-details">
                  <h4>{item.name}</h4>
                  <p className="item-price">€{(item.price * item.quantity).toFixed(2).replace('.', ',')}</p>
                  <div className="cart-item-controls">
                    <div className="quantity-controls">
                      <button onClick={() => updateQuantity(item.id, -1)}><Minus size={14}/></button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)}><Plus size={14}/></button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="remove-btn">
                      <Trash2 size={16}/>
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        
        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-total">
              <span>Totaal:</span>
              <span>€{cartTotal.toFixed(2).replace('.', ',')}</span>
            </div>
            <p style={{ fontSize: '0.85rem', color: '#666', marginBottom: '15px', textAlign: 'center', lineHeight: '1.4' }}>
              Klik op de knop hieronder om je bestelling via e-mail te plaatsen. Vergeet niet je <strong>naam, adres en woonplaats</strong> én je <strong>keuze voor logo/slogan</strong> in de e-mail in te vullen!
            </p>
            <button className="btn checkout-btn" onClick={handleCheckout}>
              Bestellen via E-mail
            </button>
          </div>
        )}
      </div>
    </>
  );
}
