import { useState } from 'react'
import './App.css'
import Products from './components/products'
import ShoppingBasket from './components/ShoppingBasket';
import {type Prod} from "./components/Product";
import CartIcon from './components/CartIcon';

function App() {
  const [count, setCount] = useState(0);
  const [basket, setBasket] = useState<Prod[]>([]);

  function addToBasket(item: Prod){
    setBasket([...basket, item]);
  }

  function removeFromBasket(item: Prod){
    setBasket(basket.filter(el => el.id!==item.id));
  }

  return (
    <>
      <div className="mx-auto max-w-md overflow-hidden rounded-xl bg-white shadow-md md:max-w-2xl p-2 m-2">
        <div className="text-lg font-semibold tracking-wide text-indigo-500 uppercase">Acme Gifts</div>
        <div className="md:flex flex-col">
          
          <div className="mx-auto p-1 m-1">
            <Products 
              basket={basket}
              addToBasket={addToBasket}/>

          </div>
          <div className="p-1 m-1">
            <div className="flex flex-row">
              
              <span className="text-sm font-semibold tracking-wide text-grey-300">Shopping Basket</span>
              <div className="mx-4"><CartIcon count={basket.length}></CartIcon></div>
            </div>
            
            <ShoppingBasket
              basket={basket}
              removeFromBasket={removeFromBasket}/>
            
          </div>
          
          
        </div>
      </div>
      
    </>
  )
}

export default App
