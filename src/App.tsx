import React, { useEffect, useState } from 'react';
import './App.css';

type Operator = "+" | "-" | "*" | "/"

const operate = (a: number, b: number, op: Operator) => {
  switch (op) {
    case "+":
      return a + b;
    case "-":
      return a - b;
    case "*":
      return a * b;
    case "/":
      return b === 0 ? Infinity : a/ b;
  }
}

function formatNumber(n: number): string {
  if (!Number.isFinite(n)) return "Error";

  // Avoid floating-point noise, cap precision
  const rounded = Math.round(n * 1e12) / 1e12;

  // Use Intl for better formatting
  return new Intl.NumberFormat(undefined, {
    useGrouping: false,
    maximumFractionDigits: 12,
  }).format(rounded)
}

// Styles
const containerStyle: React.CSSProperties = {
  width: '210px',
  height: '500px',
  padding: '10px',
  textAlign: 'center',
  fontFamily: 'sans-serif',
};

const keyGridStyle: React.CSSProperties = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '2px',
  justifyContent: 'space-between',
};

// Key
interface KeyProps {
  label: string;
  onPress: () => void;
  ariaLabel?: string;
}

function Key({ label, ariaLabel, onPress}: KeyProps) {
  const buttonStyle: React.CSSProperties = {
    width: '50px',
    height: '50px',
    padding: '15px',
    fontSize: '18px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
  };

  return (
    <button style={buttonStyle} aria-label={ariaLabel || label} onClick={onPress}>
      {label}
    </button>
  )
}

// Display
interface DisplayProps {
  value: string;
}

function Display({ value }: DisplayProps) {
  const displayStyle: React.CSSProperties = {
    background: '#eee',
    padding: '15px',
    marginBottom: '10px',
    fontSize: '22px',
    borderRadius: '4px',
    textAlign: 'right',
    overflowX: 'auto',
  };

  return (
    <div style={displayStyle}>{value}</div>
  )
}

function App() {
  const [display, setDisplay] = useState("0");

  const buttons = [
    { label: "AC", ariaLabel: "Clear" }, { label: "", ariaLabel: "EmptyKey" }, { label: "⌫", ariaLabel: "Backspace" }, { label: "/", ariaLabel: "Divide" },
    { label: "7" }, { label: "8" }, { label: "9" }, { label: "*", ariaLabel: "Multiply" },
    { label: "4" }, { label: "5" }, { label: "6" }, { label: "-", ariaLabel: "Subtract" },
    { label: "1" }, { label: "2" }, { label: "3" }, { label: "+", ariaLabel: "Add" },
    { label: "", ariaLabel: "EmptyKey" }, { label: "0" }, { label: "." }, { label: "=" },
  ];

  const calculate = () => {
    try {
      setDisplay(eval(display).toString());
    } catch {
      setDisplay("ERROR");
    }
  }

  const backspace = () => setDisplay(prev => (prev.length > 1 ? prev.slice(0, -1) : "0"))

  const clear = () => setDisplay("0")

  const handleClick = (inp: string) => {
    if (display === "ERROR") {
      setDisplay(inp)
    } else if (inp === "AC") {
      clear()
    } else if (inp === "⌫") {
      backspace()
    } else if (inp === "=") {
      calculate()
    } else {
      setDisplay(display === "0" ? inp : display + inp)
    }
  }

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (/[[0-9+\-*/.]]/.test(e.key)) {
        setDisplay(prev => (prev === "0" ? e.key : prev + e.key));
      } else if (e.key === "Enter") {
        calculate();
      } else if (e.key === "Backspace") {
        backspace()
      } else if (e.key === "Clear") {
        clear()
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  })

  return (
    <div style={containerStyle}>
      <Display value={display} />
      <div style={keyGridStyle}>
        {
          buttons.map((b, idx) => (
            <Key key={idx} label={b.label} ariaLabel={b.ariaLabel} onPress={() => handleClick(b.label)}/>
          ))
        }
      </div>
    </div>
  );
}

export default App;
