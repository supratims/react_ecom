import CartIconSvg from "./CartIconSvg";

export interface Prod {
    id: string,
    title: string,
    description: string,
    price: number
  }

type Props = {
    item: Prod,
    basket: Prod[],
    handleAdd: (item: Prod) => void
}

export function Product({item, basket, handleAdd}: Props){

    return (
        <div className="rounded-md m-1 p-2 outline-blue-500 bg-sky-100 flex justify-between items-start">
            <div>
                <span className="text-md font-semibold tracking-wide text-indigo-500 ">{item.title}</span>
                <p className="text-sm tracking-wide text-black-500 ">{item.description}</p>
                <span className="text-green-600">£{item.price}</span>
            </div>
            
            {
                basket.some(el => el.id===item.id) ? <div>
                    <CartIconSvg/>
                </div> : 

                <button
                    className="ml-4 whitespace-nowrap rounded-md bg-blue-500 px-3 py-1 text-sm font-medium text-white hover:bg-blue-800 transition"
                    onClick={() => handleAdd(item)}
                >
                    Add to Basket
                </button>
            }
        </div>

    );
}

