import Svg, { Path } from "react-native-svg";

export const SortIcon = ({ color = "black", size = 24 }) => (
  <Svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
  >
    {/* Стрелка вверх */}
    <Path
      d="M8 17V5M8 5L4 9M8 5L12 9"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />

    {/* Стрелка вниз */}
    <Path
      d="M16 7V19M16 19L12 15M16 19L20 15"
      stroke={color}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
