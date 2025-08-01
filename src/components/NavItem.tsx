import { Link } from 'react-router-dom'



const NavItem = ({to,label}:{to:string,label:string}) => {
  return (
    <li className='mr-5 hover:text-red-060'>
        <Link to={to}>{label}</Link>
    </li>
  )
}

export default NavItem