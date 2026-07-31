import React,{useState, useEffect} from 'react'
import { MenuCards } from '../components/MenuCards'

import'../components/style/menu.css'
import { MenuHeader } from '../components/MenuHeader';
import { carddata } from '../data/carddata';
import { fetchProducts } from '../api/productApi';



export const Menu = () => {
  const [selectedStyle, setSelectedStyle] = useState("All");
    const [filter,setfilter]=useState(true);
    const [products, setProducts] = useState(carddata);
    const [loading, setLoading] = useState(true);

    // Fetch from the backend (MongoDB) whenever the style filter changes.
    // Falls back to the local static catalog if the backend is unreachable.
    useEffect(() => {
      let isMounted = true;
      setLoading(true);

      fetchProducts({ style: selectedStyle, limit: 100 })
        .then((data) => {
          if (isMounted) setProducts(data.products);
        })
        .catch(() => {
          if (isMounted) {
            setProducts(
              selectedStyle === 'All'
                ? carddata
                : carddata.filter((card) => card.style === selectedStyle)
            );
          }
        })
        .finally(() => {
          if (isMounted) setLoading(false);
        });

      return () => { isMounted = false; };
    }, [selectedStyle]);

  const filteredShoes = products;

  return (
    <>
    <MenuHeader title={selectedStyle} count={filteredShoes.length} setfilter={setfilter} filter={filter}/>
    <div className="menu-layout">

      {/* Sidebar */}
   {  filter && <aside className="sidebar">
        <h3>Filter by Style</h3>
        <button onClick={() => setSelectedStyle("All")}>All</button>
        <button onClick={() => setSelectedStyle("Running")}>Running</button>
        <button onClick={() => setSelectedStyle("Casual")}>Casual</button>
        <button onClick={() => setSelectedStyle("Street")}>Street</button>
        <button onClick={() => setSelectedStyle("Football")}>Football</button>
            <button onClick={() => setSelectedStyle("Jordan")}>Jordan</button>
        <button onClick={() => setSelectedStyle("LifeStyle")}>LifeStyle</button>
        <button onClick={() => setSelectedStyle("BasketBall")}>BasketBall</button>
        <button onClick={() => setSelectedStyle("Training and Gym")}>Training and Gym</button>
        <button onClick={() => setSelectedStyle("Walking")}>Walking</button>
               <button onClick={() => setSelectedStyle("BaseBall")}>BaseBall</button>
        <button onClick={() => setSelectedStyle("Golf")}>Golf</button>
        <button onClick={() => setSelectedStyle("Boots")}>Boots</button>
        <button onClick={() => setSelectedStyle("Sandals and slider")}>Sandals and slider</button>
        <button onClick={() => setSelectedStyle("Lacrosse")}>Lacrosse</button>
      </aside>
}

      {/* Cards */}
      <div className="menu-section">
        {loading && <p>Loading products...</p>}
        {!loading && filteredShoes.map(card => (
          <MenuCards   key={card._id || card.id} {...card} id={card._id || card.id} />
        ))}
      </div>

    </div>
    </>
  );
};
