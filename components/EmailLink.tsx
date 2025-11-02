import Link from "next/link"
import { COMPANY_INFO } from "@/lib/constants"

interface EmailLinkProps {
  email?: string
  children?: React.ReactNode
  className?: string
}

export function EmailLink({
  email = COMPANY_INFO.email,
  children,
  className,
}: EmailLinkProps) {
  return (
    <Link href={`mailto:${email}`} className={className}>
      {children || email}
    </Link>
  )
}


