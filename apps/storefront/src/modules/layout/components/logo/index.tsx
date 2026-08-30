import { STORE_NAME } from "@lib/constants"
import { clx } from "@modules/common/components/ui"
import Image from "next/image"

const Logo = ({
  light = false,
  priority = false,
}: {
  light?: boolean
  priority?: boolean
}) => {
  return (
    <span
      className={clx(
        "inline-flex items-center gap-2",
        light ? "text-white" : "text-[#1E293B]"
      )}
    >
      <Image
        src="/nexora-cart.png"
        alt=""
        width={126}
        height={111}
        priority={priority}
        className="h-8 w-auto"
      />
      <span className="text-[1.375rem] font-extrabold tracking-tight leading-none">
        {STORE_NAME}
      </span>
    </span>
  )
}

export default Logo
