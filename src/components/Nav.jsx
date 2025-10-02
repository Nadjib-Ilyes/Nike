import { headerLogo } from '../assets/images';
import { hamburger }from '../assets/icons';
import { navLinks } from '../constants';
const Nav = () => {
  return (
    <header className='padding-x py-8 absolute z-10 w-full'>
        <nav className='flex justify-between items-center max-container'>
            <a href="/">
                <img src={headerLogo} alt="logo" width={130} height={29} />
            </a>

            <ul className='flex-1 flex gap-16 justify-center max-lg:hidden'>
                {navLinks.map((link) => (
                    <li key={link.label}> 
                        <a href={link.href} className='font-montserrat text-gray-600 text-lg'>{link.label}</a>
                    </li>
                ))}
            </ul>

            <div className='flex gap-2 max-lg:hidden font-montserrat font-semibold'>
                <a href="">Sign in</a>
                <a href="">/</a>
                <a href="">Explore now</a>

            </div>
            <div className='max-lg:block hidden'>
                <img src={hamburger} alt="logoHamburger" width={30} height={30} />
            </div>
            
        </nav>
    </header>
  )
}

export default Nav