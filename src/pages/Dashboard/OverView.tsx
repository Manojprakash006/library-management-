import loading from "../../assets/navbar/system.png";



import add from "../../assets/add.png";







import { COLORS, FONTS } from "../../uiconstants/constants";



import RecentIssues from "../../components/Dashboard/RecentIssues";



import OverdueBooks from "../../components/Dashboard/OverdueBooks";



import QuickActions from "../../components/Dashboard/QuickActions";



import { Pending } from "../../components/Dashboard/Pending";



import IssueBook from "../../components/IssueBook/IssueBook";



import { useState } from "react";



















const OverView = () => {



     const [issueModal, setIssueModal] = useState(false);



  



  return (



    <>



      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">



        <h1 style={{ ...FONTS.header }}>Dashboard Overview</h1>







        <div className="flex gap-3">



          {/* <button



            className="flex items-center gap-2 rounded-lg border border-[#0000001A] px-4 py-2 text-sm hover:bg-gray-100"



            style={{ ...FONTS.model.subheader }} >



            <img src={loading} alt="refresh" className="h-4 w-4" />



            Refresh



          </button> */}







          <button



               onClick={() => setIssueModal(true)}







            className="flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm text-white hover:bg-blue-700"



            style={{ ...FONTS.model.subheader, background: COLORS.primary }} >



            <img src={add} alt="add"







            className="h-4 w-4" />



            Issue Book



          </button>



        </div>



      </div>



      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2 mb-3">



    



        <RecentIssues/>



         <OverdueBooks/>



         <QuickActions/>



        <Pending/>



      </div>



      {issueModal&&(



        <IssueBook



        onClose={()=>setIssueModal(false)}/>



      )}



    </>



    



  );



};







export default OverView;



