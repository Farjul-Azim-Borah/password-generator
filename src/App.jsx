import { useState, useCallback, useEffect } from "react"


function App() {
  
  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [password, setPassword] = useState('')
  const [isCopied, setCopied] = useState(false)


  const generatePassword = useCallback(() => {
    const getRandomIndex = (max) => {
      const randomBuffer = new Uint32Array(1);
      window.crypto.getRandomValues(randomBuffer);
      return randomBuffer[0] % max;
    };

    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    const numbers = "0123456789";
    const specials = "!@#$%^&*():?{}/><-_=+";

    let pool = letters;
    let pass = ""; 

    pass += letters[getRandomIndex(letters.length)];

    if (numberAllowed) {
      pass += numbers[getRandomIndex(numbers.length)];
      pool += numbers;
    }

    if (charAllowed) {
      pass += specials[getRandomIndex(specials.length)];
      pool += specials;
    }

    const remainingLength = Math.max(0, length - pass.length);
    for (let i = 0; i < remainingLength; i++) {
      pass += pool[getRandomIndex(pool.length)];
    }

    let shuffledPass = "";

    while (pass.length > 0) {
      const randomIndex = getRandomIndex(pass.length);

      shuffledPass += pass[randomIndex];

      pass = pass.slice(0, randomIndex) + pass.slice(randomIndex + 1);
    }

    setPassword(shuffledPass);
  }, [length, charAllowed, numberAllowed]);


  useEffect(() => {
    generatePassword();
  }, [length, numberAllowed, charAllowed, generatePassword]);

  const copyPasswordToClipBorad = () => {
    window.navigator.clipboard.writeText(password)
    setCopied(true)

    setTimeout(()=>{
      setCopied((prev)=>{!prev})
    }, 2000)
  }

  return (
    <>
      <div className="w-full max-w-[600px] mx-auto bg-slate-800 shadow-xl rounded-2xl p-8 my-8 border border-slate-700">
        <h1 className="text-2xl font-bold tracking-tight text-center text-white mb-6">
          Password Generator
        </h1>

        <div className="flex rounded-xl overflow-hidden bg-slate-700 border border-slate-600">
          <input
            type="text"
            value={password}
            className="outline-none w-full py-3 px-4 bg-transparent text-slate-100 placeholder-slate-400 font-mono text-lg tracking-wider"
            placeholder="Password"
            readOnly
          />
          <button
          onClick={copyPasswordToClipBorad}
          className="bg-indigo-600 hover:bg-indigo-500 active:bg-indigo-700 text-white px-6 py-3 font-semibold transition-colors shrink-0">
            {isCopied ? "Copied !!" : "Copy"}
          </button>
        </div>

        <div className="flex text-sm gap-x-6 my-6 justify-center">
          <div className="flex items-center gap-x-1">
            <input
              type="range"
              min={8}
              max={36}
              value={length}
              className="cursor-pointer"
              onChange={(e) => setLength(e.target.value)}
            />
            <label htmlFor="length">Length : {length}</label>
          </div>

          <div className="flex items-center gap-x-1">
            <input
              defaultChecked={numberAllowed}
              onChange={() => {
                setNumberAllowed((prev) => !prev);
              }}
              type="checkbox"
              name=""
              id=""
            />
            <label htmlFor="number">Numbers </label>
          </div>

          <div className="flex items-center gap-x-1">
            <input
              defaultChecked={charAllowed}
              onChange={() => {
                setCharAllowed((prev) => !prev);
              }}
              type="checkbox"
              name=""
              id=""
            />
            <label htmlFor="charInput">Characters </label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App
