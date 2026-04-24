// import { useNavigate, Link, useLocation } from "react-router-dom";
// import cn from "classnames";


// import {HomeIcon, CashIcon, DesktopComputerIcon, DocumentReportIcon, GlobeAltIcon, LightBulbIcon, DocumentSearchIcon, PresentationChartBarIcon, PresentationChartLineIcon, CalendarIcon} from '@heroicons/react/outline';

// const icons = {
//     dashboard:  HomeIcon,
//     fund: CashIcon,
//     airtime: DocumentReportIcon,
//     data: GlobeAltIcon,
//     electricity: LightBulbIcon,
//     cabletv: DesktopComputerIcon,
//     faq: DocumentSearchIcon,
//     wallet: CalendarIcon,
//     order: PresentationChartBarIcon,
//     bills: PresentationChartLineIcon
// }


// const NavLink = ({href, onClick, children, icon, className}) => {
//     const router = useRouter();
//     const isActive = router.pathname === href;

//     const Icon = icons[icon] || HomeIcon;

//     const clickHandler = (event) => {
//         if(onClick) {
//             onClick(event);
//         }
//     }

//     return (<Link href={href}>
//         <a className={cn('inline-flex w-full px-3 py-2 space-x-2 rounded-sm text-sm hover:bg-slate-600/50 hover:text-white items-center', {'bg-slate-600/50 text-white': isActive, 'text-slate-100': !isActive}, className )} onClick={clickHandler}><span><Icon className='w-6 h-6' /></span><span>{children}</span></a>
//     </Link>)

// }


// export default NavLink; 
import { Link, useLocation } from "react-router-dom";
import cn from "classnames";
// Ensure you are importing from /24/outline for v2
import { 
  HomeIcon, 
  BanknotesIcon, 
  ComputerDesktopIcon, 
  DocumentTextIcon, 
  GlobeAltIcon, 
  LightBulbIcon, 
  MagnifyingGlassIcon, 
  ChartBarIcon, 
  ChartPieIcon, 
  CalendarIcon 
} from '@heroicons/react/24/outline';

const icons = {
    dashboard: HomeIcon,
    fund: BanknotesIcon,
    airtime: DocumentTextIcon,
    data: GlobeAltIcon,
    electricity: LightBulbIcon,
    cabletv: ComputerDesktopIcon,
    faq: MagnifyingGlassIcon,
    wallet: CalendarIcon,
    order: ChartBarIcon,
    bills: ChartPieIcon
};

const NavLink = ({ to, onClick, children, icon, className }) => {
    const { pathname } = useLocation();
    const isActive = pathname === to;

    const Icon = icons[icon] || HomeIcon;

    const clickHandler = (event) => {
        if (onClick) onClick(event);
    };

    return (
        <Link 
            to={to} 
            onClick={clickHandler}
            className={cn(
                'inline-flex w-full px-3 py-2 space-x-2 rounded-sm text-sm hover:bg-slate-600/50 hover:text-white items-center transition-colors', 
                { 'bg-slate-600/50 text-white font-semibold': isActive, 'text-slate-100': !isActive }, 
                className
            )}
        >
            <span><Icon className='w-6 h-6' /></span>
            <span>{children}</span>
        </Link>
    );
};

export default NavLink;
