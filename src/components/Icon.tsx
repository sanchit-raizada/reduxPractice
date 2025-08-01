import type { RootState } from "@/redux/store";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useState } from "react";
import Cart from "./common/Cart";

import { useSelector } from "react-redux";

const Icon = () => {
  const { totalItems } = useSelector((state: RootState) => state.cart);

  const [showSideBar, setShowSidebar] = useState(false);

  const showRightBar = () => {
    setShowSidebar(true);
  };

  const hideRightBar = () => {
    setShowSidebar(false);
  };

  return (
    <div className="flex w-[80px] h-[50px] items-center justify-center  space-x-2 relative mr-3">
      <div>
        <FontAwesomeIcon
          icon="heart"
          className="hover:text-yellow-500 text-xl"
        />
      </div>
      <div>
        <FontAwesomeIcon
          icon="shopping-cart"
          className="hover:text-yellow-500  z-10 relative text-xl"
          onClick={showRightBar}
        />
        {showSideBar && (
          <div className="fixed top-15 right-0 w-60">
            <Cart closeBtn={hideRightBar} />
          </div>
        )}
        {totalItems > 0 ? (
          <span className="absolute top-0 right-1  bg-yellow-500 px-1 text-[15px] text-white rounded-md">
            {totalItems}
          </span>
        ) : null}
      </div>
    </div>
  );
};

export default Icon;
