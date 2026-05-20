import { useState } from "react";

const ColorPicker = () => {
  // currently selected color (by click or keyboard activation)
  const [selectedColor, setSelectedColor] = useState({ hex: null, name: null });
  // index of the item that is visually focused (hover or keyboard focus)
  const [focusedIndex, setFocusedIndex] = useState(null);

  const colors = [
    { name: "Red", hex: "#FF0000" },
    { name: "Green", hex: "#00FF00" },
    { name: "Blue", hex: "#0000FF" },
    { name: "Yellow", hex: "#FFFF00" },
    { name: "Cyan", hex: "#00FFFF" },
    { name: "Magenta", hex: "#FF00FF" },
  ];

  // handleClick: fired when a user clicks (mouse or touch) an item.
  // Sets the chosen color into component state so it can be displayed/used.
  const handleClick = (color) => {
    setSelectedColor(color);
  };

  // handleMouseEnter: fired when the mouse pointer moves over an item.
  // We update `focusedIndex` so the hovered item visually appears focused.
  // This is purely visual and does not change selection.
  const handleMouseEnter = (hex) => {
    setFocusedIndex(colors.findIndex((color) => color.hex === hex));
  };

  // handleMouseLeave: fired when the mouse leaves an item.
  // Clear the visual focus introduced by hover.
  const handleMouseLeave = () => {
    setFocusedIndex(null);
  };

  // handleFocus: fired when an item receives keyboard focus (tabbing or programmatic).
  // Mirrors mouse hover behavior for keyboard users so they can see the focused item.
  const handleFocus = (index) => {
    setFocusedIndex(index);
  };

  // handleBlur: fired when an item loses keyboard focus.
  // Clear the focused index so the visual focus state is removed.
  const handleBlur = () => {
    setFocusedIndex(null);
  };

  // handleKeyDown: keyboard activation and basic keys handling while an item is focused.
  // - Enter/Space: activate/select the color (same as clicking).
  // Note: some browsers use "Spacebar" or " ", so you can normalize if needed.
  const handleKeyDown = (e, index) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setSelectedColor(colors[index]);
    }
  };

  return (
    <section className="color-picker">
      <h1>Color Picker</h1>
      <p>Choose any color</p>

      <div className="class-list">
        {colors.map((color, index) => (
          <div
            key={index}
            className={`color-item ${focusedIndex === index ? "focused" : ""}`}
            style={{ backgroundColor: color.hex }}
            // mouse/touch selection
            onClick={() => handleClick(color)}
            // hover visual focus
            onMouseEnter={() => handleMouseEnter(color.hex)}
            onMouseLeave={handleMouseLeave}
            // keyboard focus/blur mirror hover
            onFocus={() => handleFocus(index)}
            onBlur={handleBlur}
            // keyboard activation (Enter/Space)
            onKeyDown={(e) => handleKeyDown(e, index)}
            tabIndex={0}
          >
            {selectedColor.hex === color.hex && (
              <span className="color-code">{selectedColor.name || color.hex}</span>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default ColorPicker;