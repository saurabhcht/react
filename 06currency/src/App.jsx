import { useState } from 'react'
import './App.css'
import usecurrencyinfo from './hooks/usecurrencyinfo.js'
import Inputbox from './components/Inputbox'

function App() {
  const [amount, setAmount] = useState(0)
  const [from, setfrom] = useState("usd")
  const [to,setto] = useState("inr")
  const [convertamount , setconvertamount ] = useState(0)


  // using our hook
  const currencyinfo = usecurrencyinfo(from);
  
  const options = Object.keys(currencyinfo);

  const swap = () =>{
    const temp = from 
    setfrom(to)
    setto(from)
    setconvertamount(amount)
    setAmount(convertamount);

  }


  const convert = () =>{
    setconvertamount(amount * currencyinfo[to])
  }


  return (
    <div
        className="w-full h-screen flex  justify-center items-center gap-10 bg-cover bg-no-repeat"
        style={{
            backgroundImage: `url('https://images.pexels.com/photos/3532540/pexels-photo-3532540.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')`,
            
        }}
        
    >
<div className='flex items-center justify-center gap-10 '>
        <div className=' w-60'>
            <img src="https://images.pexels.com/photos/36290224/pexels-photo-36290224.jpeg" alt=""
            className='w-full h-auto object-cover rounded-lg '
            
             />
        </div>
        </div>
        <div className=" max-w-md w-full">
            
            <div className="w-full max-w-md mx-auto border border-gray-60 rounded-lg p-5 backdrop-blur-sm bg-white/30">
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        convert()
                       
                    }}
                >
                    <div className="w-full mb-1">
                        <Inputbox
                            label="From"
                            amount={amount}
                            currencyOptions={options}
                            onCurrencyChange={(currency) => setfrom(currency)}
                            selectCurrency={from}
                            onAmountChange={(amount) => setAmount(amount)}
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
                        <Inputbox
                            label="To"
                            amount={convertamount}
                            currencyOptions={options}
                            onCurrencyChange={(currency) => setfrom(currency)}
                            selectCurrency={to}
                            amountDisable
                            onAmountChange={(amount) => setAmount(amount)}
                            currencyDisable
                        />
                    </div>
                    <button type="submit" className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg">
                        Convert {from.toUpperCase()} to {to.toUpperCase()}
                    </button>

 
                </form>

                
            </div>
        </div>
    </div>
);
}

export default App