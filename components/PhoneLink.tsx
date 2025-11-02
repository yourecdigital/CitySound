import Link from "next/link"
import { formatPhone } from "@/lib/format-phone"
import { COMPANY_INFO } from "@/lib/constants"

interface PhoneLinkProps {
  phone?: string
  children?: React.ReactNode
  className?: string
}

export function PhoneLink({
  phone = COMPANY_INFO.phone,
  children,
  className,
}: PhoneLinkProps) {
  const formattedPhone = formatPhone(phone)
  const telLink = `tel:${phone.replace(/\D/g, "")}`

  return (
    <Link href={telLink} className={className}>
      {children || formattedPhone}
    </Link>
  )
}


