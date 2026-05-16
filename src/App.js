import "./styles.css";
import { useState, useEffect } from "react";

export default function App() {
  const [data, setData] = useState([]);
  const [text, setText] = useState("");
  const [debouncedText, setDebouncedText] = useState("");

  const fetchApi = async () => {
    const res = await fetch(
      `https://dummyjson.com/products/search?q=${debouncedText}`
    );
    const newData = await res.json();
    setData(newData.products);

    console.log(data.products);
  };

  useEffect(() => {
    if (!text) return;
    const tid = setTimeout(() => {
      setDebouncedText(text);
    }, 300);

    return () => clearTimeout(tid);
  }, [text]);

  useEffect(() => {
    if (!debouncedText) return;
    fetchApi();
  }, [debouncedText]);

  const highlightedText = (value) => {
    if (!debouncedText) return value;

    const lowerValue = value.toLowerCase();
    const lowerSearch = debouncedText.toLowerCase();

    const matchIndex = lowerValue.indexOf(lowerSearch);

    if (matchIndex === -1) return value;

    const before = value.slice(0, matchIndex);
    const match = value.slice(matchIndex, matchIndex + debouncedText.length);
    const after = value.slice(matchIndex + debouncedText.length);

    return (
      <>
        {before}
        <span style={{ backgroundColor: "yellow" }}>{match}</span>
        {after}
      </>
    );
  };

  const highlightedTextNew = (value) => {
    if (!debouncedText) return value;

    const lowerValue = value.toLowerCase();
    const lowerSearch = debouncedText.toLowerCase();

    let startIndex = 0;
    const parts = [];

    while (true) {
      const matchIndex = lowerValue.indexOf(lowerSearch, startIndex);

      // no more matches
      if (matchIndex === -1) {
        parts.push(value.slice(startIndex));
        break;
      }

      // text before match
      parts.push(value.slice(startIndex, matchIndex));

      // highlighted match
      parts.push(
        <span key={matchIndex} style={{ backgroundColor: "yellow" }}>
          {value.slice(matchIndex, matchIndex + lowerSearch.length)}
        </span>
      );

      // move pointer forward
      startIndex = matchIndex + lowerSearch.length;
    }

    return parts;
  };

  return (
    <div className="App">
      <h1>Hello CodeSandbox</h1>
      <h2>Start editing to see some magic happen!</h2>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <div>
        {data.map((item) => (
          <p key={item.id}>{highlightedText(item.title)}</p>
        ))}
      </div>
      <div>{highlightedTextNew("hello gaurav how are you hell ")}</div>
    </div>
  );
}
