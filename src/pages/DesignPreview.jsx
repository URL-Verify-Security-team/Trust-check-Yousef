// Temporary page: it only exists so this part can be tested alone.
// It is not needed after the parts are merged.
import { useState } from "react";
import Tabs from "../components/Tabs";
import ResultBox from "../components/ResultBox";

const tabs = [
  { id: "one", name: "First tab" },
  { id: "two", name: "Second tab" },
  { id: "three", name: "Third tab" }
];

function DesignPreview() {
  const [activeTab, setActiveTab] = useState("one");

  return (
    <div className="page">
      <h1>Design preview</h1>
      <p className="page-sub">All the building blocks of the TrustCheck design in one page.</p>

      <h2>Buttons</h2>
      <div className="row" style={{ marginBottom: "24px" }}>
        <button className="btn btn-pink">Pink</button>
        <button className="btn btn-mint">Mint</button>
        <button className="btn btn-light">Light</button>
        <button className="btn btn-dark">Dark</button>
      </div>

      <h2>Tabs</h2>
      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      <h2>Form items</h2>
      <div className="card" style={{ marginBottom: "24px" }}>
        <label>Text input</label>
        <input type="text" placeholder="Type something" />
        <label>Select</label>
        <select>
          <option>First option</option>
          <option>Second option</option>
        </select>
        <label>Text area</label>
        <textarea rows="3" placeholder="Write here"></textarea>
      </div>

      <h2>Colored cards</h2>
      <div className="shortcut-grid" style={{ marginBottom: "24px" }}>
        <div className="shortcut sun"><h3>Sun</h3><p>A yellow card.</p></div>
        <div className="shortcut mint"><h3>Mint</h3><p>A green card.</p></div>
        <div className="shortcut pink"><h3>Pink</h3><p>A pink card.</p></div>
        <div className="shortcut violet"><h3>Violet</h3><p>A purple card.</p></div>
      </div>

      <h2>Result cards (the three levels)</h2>
      <ResultBox score={12} reasons={[]} />
      <ResultBox score={45} reasons={["The link is very long.", "The domain name has many dashes."]} />
      <ResultBox score={89} reasons={["It does not use HTTPS.", "The ending .xyz is often used in spam websites."]} />
    </div>
  );
}

export default DesignPreview;
