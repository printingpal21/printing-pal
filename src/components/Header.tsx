import { NavLink } from 'react-router-dom'

export default function Header(){
  return (
    <div className="header">
      <div className="container" style={{display:'flex', alignItems:'center', gap:'1rem', justifyContent:'space-between'}}>
        <div style={{fontWeight:900, fontSize:'1.25rem'}}>🖨️ Printing Pal</div>
        <nav style={{display:'flex', gap:'.25rem', flexWrap:'wrap'}}>
          <NavLink to="/" className={({isActive})=> isActive?'active':''}>Home</NavLink>
          {/* future tabs:
          <NavLink to="/products" className={({isActive})=> isActive?'active':''}>Products</NavLink>
          <NavLink to="/faq" className={({isActive})=> isActive?'active':''}>FAQ</NavLink>
          <NavLink to="/about" className={({isActive})=> isActive?'active':''}>About</NavLink>
          <NavLink to="/contact" className={({isActive})=> isActive?'active':''}>Contact</NavLink>
          <NavLink to="/admin" className={({isActive})=> isActive?'active':''}>Admin</NavLink>
          */}
        </nav>
      </div>
    </div>
  )
}
