import { Text, clx } from "@modules/common/components/ui"
import ChevronDown from "@modules/common/icons/chevron-down"
import * as AccordionPrimitive from "@radix-ui/react-accordion"
import React from "react"

type AccordionItemProps = AccordionPrimitive.AccordionItemProps & {
  title: string
  subtitle?: string
  description?: string
  required?: boolean
  tooltip?: string
  forceMountContent?: true
  headingSize?: "small" | "medium" | "large"
  customTrigger?: React.ReactNode
  complete?: boolean
  active?: boolean
  triggerable?: boolean
  children: React.ReactNode
}

type AccordionProps =
  | (AccordionPrimitive.AccordionSingleProps &
      React.RefAttributes<HTMLDivElement>)
  | (AccordionPrimitive.AccordionMultipleProps &
      React.RefAttributes<HTMLDivElement>)

const Accordion: React.FC<AccordionProps> & {
  Item: React.FC<AccordionItemProps>
} = ({ children, ...props }) => {
  return (
    <AccordionPrimitive.Root {...props}>{children}</AccordionPrimitive.Root>
  )
}

const Item: React.FC<AccordionItemProps> = ({
  title,
  subtitle,
  description,
  children,
  className,
  headingSize: _headingSize = "large",
  customTrigger = undefined,
  forceMountContent = undefined,
  triggerable: _triggerable,
  ...props
}) => {
  return (
    <AccordionPrimitive.Item
      {...props}
      className={clx("border-b border-grey-10 last:border-b-0", className)}
    >
      <AccordionPrimitive.Header>
        <AccordionPrimitive.Trigger className="group flex w-full items-center justify-between gap-4 py-4 text-left outline-none">
          <div className="flex min-w-0 flex-col">
            <Text className="text-base font-semibold tracking-tight text-brand-900">
              {title}
            </Text>
            {subtitle && (
              <Text as="span" className="mt-0.5 text-small-regular text-grey-60">
                {subtitle}
              </Text>
            )}
          </div>
          {customTrigger || (
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-grey-5 text-brand-800 transition-colors group-hover:bg-brand-50 group-data-[state=open]:bg-brand-50">
              <ChevronDown
                size={16}
                className="transition-transform duration-200 group-data-[state=open]:rotate-180"
              />
            </span>
          )}
        </AccordionPrimitive.Trigger>
      </AccordionPrimitive.Header>
      <AccordionPrimitive.Content
        forceMount={forceMountContent}
        className={clx(
          "overflow-hidden radix-state-closed:animate-accordion-close radix-state-open:animate-accordion-open radix-state-closed:pointer-events-none"
        )}
      >
        <div className="pb-5">
          {description && <Text>{description}</Text>}
          <div className="w-full min-w-0">{children}</div>
        </div>
      </AccordionPrimitive.Content>
    </AccordionPrimitive.Item>
  )
}

Accordion.Item = Item

export default Accordion
