import { useId } from 'react'

const IconKnockout = ({ knockout, children }) => {
  const maskId = useId()

  return (
    <>
      <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
        <rect width="24" height="24" fill="#fff" stroke="none" />
        <g fill="none" stroke="#000">
          {knockout}
        </g>
      </mask>
      <g mask={`url(#${maskId})`}>{children}</g>
    </>
  )
}

export default IconKnockout
