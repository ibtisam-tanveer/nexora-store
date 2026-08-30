import React from "react"

import { IconProps } from "types/icon"

type StarProps = IconProps & {
  filled?: boolean
}

const Star: React.FC<StarProps> = ({
  size = "16",
  color = "currentColor",
  filled = true,
  ...attributes
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill={filled ? color : "none"}
      xmlns="http://www.w3.org/2000/svg"
      {...attributes}
    >
      <path
        d="M8 1.5L9.9 5.35L14.15 5.97L11.075 8.965L11.8 13.2L8 11.2L4.2 13.2L4.925 8.965L1.85 5.97L6.1 5.35L8 1.5Z"
        stroke={color}
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default Star
