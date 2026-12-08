export default function CustomTag({ color, op = 0.3, ...props }) {
  return (
    <span style={{ color, background: `${hexToRgba(color, op)}` }}>
      {props.children}
    </span>
  );
}
function hexToRgba(hex, op) {
  // Remove the hash symbol if present
  hex = hex.replace("#", "");

  // Extract the red, green, and blue components
  let r = parseInt(hex.substring(0, 2), 16);
  let g = parseInt(hex.substring(2, 4), 16);
  let b = parseInt(hex.substring(4, 6), 16);

  return `rgba(${r}, ${g}, ${b}, ${op})`;
}
