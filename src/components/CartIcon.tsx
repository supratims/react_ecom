import CartIconSvg from "./CartIconSvg";

type Props = {
    count: number
}

const CartIcon = ({ count }: Props) => {
    return (
      <div className="relative inline-flex">
        <CartIconSvg/>
  
        {/* Badge */}
        {count > 0 && (
          <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-500 text-xs font-bold text-white">
            {count}
          </span>
        )}
      </div>
    );
  };
  
  export default CartIcon;
  