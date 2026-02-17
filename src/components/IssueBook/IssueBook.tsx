import React from 'react'
import { FONTS } from '../../uiconstants/constants'
type IssueCardProps ={
    onClose:() => void
}

const IssueBook :React.FC<IssueCardProps> = ({onClose}) => {
  
    return (
 <>
 <div><h1 style={{...FONTS.header}} className='text-[#0A0A0A]'>Issue Book to Member</h1>
 <p style={{...FONTS.model.para}}>Select a book, member, and issue type to complete the transaction</p>
   <button
            onClick={onClose}
            className="ml-auto p-1.5 rounded-lg hover:bg-gray-100 transition-colors text-gray-400 hover:text-gray-600 shrink-0"
            aria-label="Close"
          >
            ✕
          </button>
 </div>
 </>
  )
}

export default IssueBook