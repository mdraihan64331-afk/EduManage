import {
  IoCalendarNumber,
  IoHomeOutline,
  IoPersonAddSharp,
} from "react-icons/io5";
import { RxPeople } from "react-icons/rx";
import { SlPeople } from "react-icons/sl";
import { SiGoogleclassroom } from "react-icons/si";
import { MdEventAvailable, MdOutlinePayments, MdOutlinePreview, MdPayment } from "react-icons/md";
import { FaChartBar, FaTrophy } from "react-icons/fa";
import {
  RiFileList2Line,
  RiLineChartLine,
  RiStickyNoteAddFill,
} from "react-icons/ri";
import { RiMoneyDollarCircleLine } from "react-icons/ri";
import { IoNotificationsOutline } from "react-icons/io5";
import { RiMedalLine } from "react-icons/ri";
import { IoDocumentTextOutline } from "react-icons/io5";
import { IoLogOutOutline } from "react-icons/io5";
import { CiViewList } from "react-icons/ci";
import { TbReportAnalytics } from "react-icons/tb";
import { BsPersonAdd } from "react-icons/bs";
import { TfiAnnouncement } from "react-icons/tfi";
import { IoIosGift } from "react-icons/io";

export const adminCatagories = [
  {
    id: 1,
    icon: <IoHomeOutline />,
    menu: "Dashboard",
    path: "/admin-dashboard/dashboard",
  },
  {
    id: 2,
    icon: <RxPeople />,
    menu: "Students",
    path: "/admin-dashboard/students",
    subMenu: [
      {
        icon: <RxPeople />,
        subMenuName: "Add Student",
        path: "/admin-dashboard/students/add-student",
      },
      {
        icon: <CiViewList />,
        subMenuName: "Student List ",
        path: "/admin-dashboard/students/list-student",
      },
    ],
  },
  {
    id: 3,
    icon: <SlPeople />,
    menu: "Teachers",
    path: "/admin-dashboard/teachers",
    subMenu: [
      {
        icon: <SlPeople />,
        subMenuName: "Add Teacher",
        path: "/admin-dashboard/teacher/add-teacher",
      },
      {
        icon: <CiViewList />,
        subMenuName: "Teacher List",
        path: "/admin-dashboard/teacher/teachers-list",
      },
    ],
  },
  {
    id: 4,
    icon: <SiGoogleclassroom />,
    menu: "Classes",
    path: "/admin-dashboard/classes",
  },
  {
    id: 5,
    icon: <MdEventAvailable />,
    menu: "Attendance",
    path: "/admin-dashboard/attendances",
    subMenu: [
      {
        icon: <IoCalendarNumber />,
        subMenuName: "Mark Attendance",
        path: "/admin-dashboard/attendances/mark-attendance",
      },
      {
        icon: <TbReportAnalytics />,
        subMenuName: "Attendance Report",
        path: "/admin-dashboard/attendances/attendance-report",
      },
    ],
  },
  {
    id: 6,
    icon: <FaChartBar />,
    menu: "Results",
    path: "/admin-dashboard/results",
    subMenu: [
      {
        icon: <BsPersonAdd />,
        subMenuName: "Add Result",
        path: "/admin-dashboard/result/add-result",
      },
      {
        icon: <MdOutlinePreview />,
        subMenuName: "Result List",
        path: "/admin-dashboard/result/view-result",
      },
    ],
  },
  {
    id: 7,
    icon: <RiLineChartLine />,
    menu: "Performance",
    path: "/admin-dashboard/performances",
    subMenu: [
      {
        icon: <IoPersonAddSharp />,
        subMenuName: "Add performance",
        path: "/admin-dashboard/performances/add-performance",
      },
      {
        icon: <RiFileList2Line />,
        subMenuName: "List performance",
        path: "/admin-dashboard/performances/list-performance",
      },
    ],
  },
  {
    id: 9,
    icon: <RiMoneyDollarCircleLine />,
    menu: "Fees / Payments",
    path: "/admin-dashboard/fees-payments",
    subMenu: [
      {
        icon: <MdPayment />,
        subMenuName: "Add Fees",
        path: "/admin-dashboard/fees-payments/add-fees"
      },
      {
        icon: <MdPayment />,
        subMenuName: "Add Payment",
        path: "/admin-dashboard/fees-payments/add-payment"
      },
      {
        icon: <MdOutlinePayments />,
        subMenuName: "Payment List",
        path: "/admin-dashboard/fees-payments/payment-list"
      }
    ]
  },
  {
    id: 10,
    icon: <IoNotificationsOutline />,
    menu: "Notice",
    path: "/admin-dashboard/notice",
    subMenu: [
      {
        icon: <RiStickyNoteAddFill />,
        subMenuName: "Add Notice",
        path: "/admin-dashboard/notice/add-notice",
      },
      {
        icon: <TfiAnnouncement />,
        subMenuName: "Notice List",
        path: "/admin-dashboard/notice/notice-list",
      },
    ],
  },
  {
    id: 11,
    icon: <RiMedalLine />,
    menu: "Rankings",
    path: "/admin-dashboard/rankings",
    subMenu: [
      {
        icon: <FaTrophy />,
        subMenuName: "Result Rankings",
        path: "/admin-dashboard/rankings/result-ranking",
      },
      {
        icon: <IoIosGift />,
        subMenuName: "Rewards",
        path: "/admin-dashboard/rankings/reward",
      },
    ],
  },
  {
    id: 15,
    icon: <IoLogOutOutline />,
    menu: "Logout",
    path: "/admin-dashboard/logout",
  },
];
