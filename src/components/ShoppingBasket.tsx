import {type Prod} from "./Product";

type Props = {
    basket: Prod[],
    removeFromBasket: (item: Prod) => void
}

export default function ShoppingBasket({basket, removeFromBasket}: Props){

    return (
        <>
            {basket.map((item, i) => 
                <div
                    key={item.id}
                    className="flex items-center justify-between rounded-md bg-sky-100 p-3 mb-2"
                    >
                    <div className="flex flex-col">
                        <span className="text-md font-semibold tracking-wide text-indigo-500">
                        {item.title}
                        </span>
                        <span className="text-sm font-medium text-green-600">
                        £{item.price}
                        </span>
                    </div>

                    <button
                        className="ml-4 whitespace-nowrap rounded-md bg-red-500 px-3 py-1 text-sm font-medium text-white hover:bg-red-700 transition"
                        onClick={() => removeFromBasket(item)}
                    >
                        Remove
                    </button>
                </div>

                

            )}
        </>
    );
}