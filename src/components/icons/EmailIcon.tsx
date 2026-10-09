import type { SVGProps } from 'react'

function EmailIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect x="0.9" y="2.4" width="18.2" height="15.2" rx="3.6" />
      <path d="m4.4 6.6 5.6 4.6 5.6-4.6" />
    </svg>
  )
}

export default EmailIcon
