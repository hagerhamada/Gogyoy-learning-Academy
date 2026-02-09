import { GiBlackHandShield } from "react-icons/gi";
import { IoIosArrowBack } from "react-icons/io";
import { AiFillAppstore, AiFillFileText, AiFillIdcard, AiFillRead, AiFillSwitcher, AiFillWechat, AiOutlineAndroid, AiOutlineTable } from "react-icons/ai";
import Link from "next/link";


const teacherSidebarItems = [
  {
    id : 0 ,
    type : 'table',
    function : () => {},
    header : 'Overview',
    icon : <AiFillAppstore />,
    link : 'overview'
  },
  {
    id : 1 ,
    type : 'table',
    function : () => {},
    header : 'My Courses',
    icon : <AiFillFileText />,
    link : 'myCourses'
  },{
    id : 2 ,
    type : 'table',
    function : () => {},
    header : 'Create Course',
    icon : <AiFillIdcard />,
    link : 'create-course'
  },{
    id : 3 ,
    type : 'table',
    function : () => {},
    header : 'My Quizzes',
    icon : <AiFillRead />,
    link : 'myQuizzes'
  },{
    id : 4 ,
    type : 'table',
    function : () => {},
    header : 'Create Quiz',
    icon : <AiFillSwitcher />,
    link : 'create-quiz'
  },{
    id : 5 ,
    type : 'table',
    function : () => {},
    header : 'Assignments',
    icon : <AiFillWechat />,
    link : 'assignments'
  },{
    id : 6 ,
    type : 'table',
    function : () => {},
    header : 'Students',
    icon : <AiOutlineAndroid />,
    link : 'students'
  },{
    id : 7 ,
    type : 'table',
    function : () => {},
    header : 'Messages',
    icon : <AiOutlineTable />,
    link : 'messages'
  },{
    id : 8 ,
    type : 'table',
    function : () => {},
    header : 'Earnings',
    icon : <AiFillAppstore />,
    link : 'earnings'
  },{
    id : 9 ,
    type : 'table',
    function : () => {},
    header : 'Analytics',
    icon : <AiFillAppstore />,
    link : 'analytics'
  },{
    id : 10 ,
    type : 'table',
    function : () => {},
    header : 'Reviews',
    icon : <AiFillAppstore />,
    link : 'reviews'
  },{
    id : 11 ,
    type : 'table',
    function : () => {},
    header : 'Notifications',
    icon : <AiFillAppstore />,
    link : 'notifications'
  },{
    id : 12 ,
    type : 'table',
    function : () => {},
    header : 'Settings',
    icon : <AiFillAppstore />,
    link : 'settings'
  },
]

function Sidebar() {
  return (
  <div className="w-[302px] min-h-screen  border-r-2">
    <div className="w-[300px] border-r-2 min-h-screen " >
      {/* logo */}
      <div className="flex items-center justify-between pt-[25px] pb-[20px] ml-[20px]">
        {/* image */}
        <div className="flex items-center gap-[10px] ">
          <GiBlackHandShield color="#a52c2d" size={20} />
          <div className="font-bold text-[25px] text-[#a52c2d]">GOGYOY</div>
        </div>
        {/* end image */}
        <div className="pr-[25px] font-bold text-[#a52c2d]">
          <IoIosArrowBack size={20} />
        </div>
      </div>
      <div className="ml-[30px] h-[1.7px] w-[230px] bg-black opacity-50" />
      <div className="ml-[30px] h-[1.7px] w-[230px] mb-[25px] bg-black opacity-50" />
      {/* end of logo */}

      {/* sidebar lits items */}
       <div className="ml-[27px] flex flex-col gap-3">
        {teacherSidebarItems.map((item , id) => (
          <Link href={`/teacherDashboard/${item.link}`} key={id} className="rounded-lg px-[8px] py-[6px] w-[250px] cursor-pointer flex items-center gap-2 hover:bg-[#a52c2d] hover:text-white transition-all duration-300">
             {item.icon}
             <div>{item.header}</div>
          </Link>
        ))}
       </div>
      {/* end sidebar lits items */}
    </div>
  </div>
    
  );
}

export default Sidebar;
