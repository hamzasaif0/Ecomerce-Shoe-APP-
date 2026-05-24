import React,{useState} from 'react'
import { MenuCards } from '../components/MenuCards'

import'../components/style/menu.css'
import { MenuHeader } from '../components/MenuHeader';
import { carddata } from '../data/carddata';



export const Menu = () => {
  const [selectedStyle, setSelectedStyle] = useState("All");
    const [filter,setfilter]=useState(true);
  const filteredShoes =
    selectedStyle === "All"
      ? carddata
      : carddata.filter(card => card.style === selectedStyle);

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
        {filteredShoes.map(card => (
          <MenuCards   key={card.id} {...card} />
        ))}
      </div>

    </div>
    </>
  );
};



