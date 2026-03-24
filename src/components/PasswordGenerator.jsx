import { useState } from "react";
import "./PasswordGenerator.css";

export default function PasswordGenerator() {

  const [length, setLength] = useState(8);
  const [includeUpper, setIncludeUpper] = useState(true);
  const [includeLower, setIncludeLower] = useState(true);
  const [includeNumber, setIncludeNumber] = useState(true);
  const [includeSymbol, setIncludeSymbol] = useState(false);
  const [password, setPassword] = useState("");

  const generatePassword = () => {
    let chars = "";

    if (includeUpper) chars += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    if (includeLower) chars += "abcdefghijklmnopqrstuvwxyz";
    if (includeNumber) chars += "0123456789";
    if (includeSymbol) chars += "!@#$%^&*()";

    if (chars === "") {
      alert("Select at least one option");
      return;
    }

    let newPassword = "";

    for (let i = 0; i < length; i++) {
      let randomIndex = Math.floor(Math.random() * chars.length);
      newPassword += chars[randomIndex];
    }

    setPassword(newPassword);
  };

  const copyPassword = () => {
    navigator.clipboard.writeText(password);
    alert("Copied!");
  };

  return (
    <div className="container">
      <div className="box">
        <h2 className="title">Password Generator</h2>

        <div className="input-group">
          <input
            type="number"
            value={length}
            onChange={(e) => setLength(e.target.value)}
            placeholder="Password Length"
          />
        </div>

        <div className="options">
          <label>
            <input type="checkbox" checked={includeUpper}
              onChange={() => setIncludeUpper(!includeUpper)} />
            Uppercase
          </label>

          <label>
            <input type="checkbox" checked={includeLower}
              onChange={() => setIncludeLower(!includeLower)} />
            Lowercase
          </label>

          <label>
            <input type="checkbox" checked={includeNumber}
              onChange={() => setIncludeNumber(!includeNumber)} />
            Numbers
          </label>

          <label>
            <input type="checkbox" checked={includeSymbol}
              onChange={() => setIncludeSymbol(!includeSymbol)} />
            Symbols
          </label>
        </div>

        <button className="btn" onClick={generatePassword}>
          Generate Password
        </button>

        <button className="btn copy-btn" onClick={copyPassword}>
          Copy Password
        </button>

        <div className="password-box">
          {password || "Your password will appear here"}
        </div>
      </div>
    </div>
  );
}