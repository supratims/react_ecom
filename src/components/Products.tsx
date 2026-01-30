import { products } from "../lib/products";
import {type Prod, Product} from "./Product";

type Props = {
    basket: Prod[],
    addToBasket: (item: Prod) => void
}

export default function Products({basket, addToBasket}: Props){

    function handleAdd(item: Prod){
        console.log(item.title + " added");
        addToBasket(item);
    }
    return (
        <div className="pb-6 m-1 flex flex-col ">
            {products.map((item, i)=> (
                <Product key={item.id}
                    item={item}
                    basket={basket}
                    handleAdd={handleAdd}/>
            ))} 
        </div>

    );
}