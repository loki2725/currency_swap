import { useState } from "react";
import InputBox from "./components/Inputbox";
import usecurrencyinfo from "./hooks/Currencyinfo";

import "./App.css";

function App() {
  const [amount, setamount] = useState();
  const [from, setfrom] = useState("usd");
  const [to, setto] = useState("inr");
  const [convertedamount, setconvertedamount] = useState(0);

  const Currencyinfo = usecurrencyinfo(from);
  const option = Object.keys(Currencyinfo);

  const swap = () => {
    setto(from);
    setfrom(to);
    setconvertedamount(amount);
    setamount(convertedamount);
  };

  const convert = () => {
    setconvertedamount(amount * Currencyinfo[to]);
  };
  return (
    <>
      <div
        className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
        style={
          {
            // backgroundImage: `url('${BackgroundImage}')`,
          }
        }
      >
        <div className="w-full">
          <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                convert();
              }}
            >
              <div className="w-full mb-1">
                <InputBox
                  label="From"
                  amount={amount}
                  currencyoption={option}
                  oncurrencychange={(currency) => setamount(amount)}
                  selectcurrency={from}
                  onamoundchange={(amount) => setamount(amount)}
                />
              </div>
              <div className="relative w-full h-0.5">
                <button
                  type="button"
                  className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
                  onClick={swap}
                >
                  swap
                </button>
              </div>
              <div className="w-full mt-1 mb-4">
                <InputBox
                  label="To"
                  amount={convertedamount}
                  currencyoption={option}
                  oncurrencychange={(currency) => setto(currency)}
                  selectcurrency={to}
                />
              </div>
              <button
                type="submit"
                className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg"
              >
                Convert
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
