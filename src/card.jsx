import { useState } from "react";
import './karta.css'

export default function Card() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`card ${expanded ? "expanded" : ""}`}
      onClick={() => setExpanded(!expanded)}
    >
      <div className="icon">📚</div>

      <h2>Kotek</h2>

      <p>
        zwierzę domowe kliknij po więcej
      </p>

      {expanded && (
        <div className="details">
          <p>
            ekspert stawia sprawe\ę jasno: miau miał miau miau
          </p>
        </div>
      )}
    </div>
  );
}