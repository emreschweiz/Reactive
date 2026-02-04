import TabButton from "./TabButton.jsx";

export default function Tabs({ items, activeKey, onChange }) {
  return (
    <div className="tabs">
      {items.map((item) => (
        <TabButton
          key={item.key}
          label={item.label}
          isActive={item.key === activeKey}
          onClick={() => onChange(item.key)}
        />
      ))}
    </div>
  );
}
