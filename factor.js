// import { useState } from "react";

import { useState } from "react";

function App() {
  return (
    <div className="font-mono py-7">
      <Header />
      <SubMain />
      <FactorElement />
    </div>
  );
}
let FactorItem = [
  { id: 1, name: "products list", price: 0, quantity: 0 },
  {
    id: 2,
    name: "Laptop",
    price: 850,
    quantity: 2,
  },
  {
    id: 3,
    name: "Keyboard",
    price: 45,
    quantity: 3,
  },
  {
    id: 4,
    name: "Mouse",
    price: 25,
    quantity: 4,
  },
  {
    id: 5,
    name: "Monitor",
    price: 210,
    quantity: 1,
  },
  {
    id: 6,
    name: "headphones",
    price: 70,
    quantity: 2,
  },
];
export default App;
function Header() {
  return (
    <div className="flex flex-row justify-between  my-5 mx-10">
      <div className="w-[60px] h-[60px]  rounded-full bg-gray-200 text-gray-800">
        <p className="my-4 mx-3 font-bold"> LOGO</p>
      </div>
      <div className="text-3xl">INVOICE</div>
    </div>
  );
}

function SubMain() {
  return (
    <div className="flex justify-between my-5 mx-10 mb-16">
      <div>
        <strong>Invoice to:</strong>
        <span>Josh Boyd</span>
        <p>Creative Lab Company</p>
        <em>123 Anywhere St,AntCity </em>
        <br></br>
        <span>+123 456 789</span>
      </div>
      <div>
        <p>Invoice No.12345</p>
        <span>{new Date().toLocaleDateString()}</span>
      </div>
    </div>
  );
}
function FactorElement() {
  const [item, setItem] = useState("");
  const [quantity, setQuantity] = useState(0);
  const [price, setPrice] = useState(0);
  const [list, setList] = useState([]);
  const [total, setTotal] = useState([null]);

  function handleAdd() {
    const obg = { item, quantity, price };
    const totals = price * quantity;
    setList([...list, obg]);
    setTotal([...total, totals]);

    console.log(obg);
  }
  function handleChange(e) {
    const selectItem = FactorItem.find((i) => i.name === e.target.value);
    setItem(selectItem.name);
    setQuantity(selectItem.quantity);
    setPrice(selectItem.price);
  }
  const TotalFactorPrice = total.reduce((t, a) => t + a, 0);

  return (
    <div>
      <div className="bg-gray-200 py-2 px-3 flex flex-row justify-between  mx-5">
        <span className="w-1/2  pl-3">Item</span>
        <div className="flex flex-row w-1/2 justify-evenly">
          <div>Qty</div> <div>Price</div>
          <div>Total</div>
          <div>Add/Delet</div>
        </div>
      </div>
      <div className="flex flex-row justify-between pl-3 my-3">
        <div className="w-1/2 mr-7">
          <select onChange={(e) => handleChange(e)}>
            {FactorItem.map((e) => (
              <option key={e.id} value={e.name}>
                {e.name}
              </option>
            ))}
          </select>
        </div>
        <div className="w-1/2 flex flex-row justify-around ">
          <div className="w[30px] text-left">{quantity}</div>
          <div className="w[30px] text-center">{price}</div>
          <div className="w[30px] text-center">{total}</div>
          <div>
            <button
              type="button"
              onClick={handleAdd}
              className="px-2 py-2 font-bold bg-gray-200 rounded-md  hover:bg-gray-300 duration-200 shadow-sm hover:shadow-md"
            >
              Add
            </button>
            <button
              type="button"
              onClick={handleAdd}
              className="px-2 py-2 font-bold bg-red-200 rounded-md ml-3 hover:bg-red-300 duration-200 shadow-sm hover:shadow-md"
            >
              Delet
            </button>
          </div>
        </div>
      </div>
      <div>
        <div>
          {list.map((e) => (
            <div className="flex flex-row justify-between pl-5">
              <div className="w-1/2">{e.item}</div>
              <div className="w-1/2 flex flex-row justify-around pr-3">
                <div className="w[30px] text-left pl-2">{e.quantity}</div>
                <div className="w[30px] text-center mr-7">{e.price}</div>
                <div className="w[30px] text-center">{e.total}</div>
                <div>
                  <button
                    type="button"
                    onClick={handleAdd}
                    className="px-6 py-2 font-bold bg-red-200 rounded-md hover:bg-red-300 duration-200 shadow-sm hover:shadow-md"
                  >
                    Delet
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="border-b-4 decoration-gray-500 my-10 mx-5"></div>
      <div className="flex flex-row px-4">
        <div className="w-2/3"></div>
        <div className="w-1/3 flex flex-row justify-center">
          <p className="pr-4">TOTAL:</p> <span>${TotalFactorPrice}</span>
        </div>
      </div>
    </div>
  );
}
