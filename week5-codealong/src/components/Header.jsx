import { useNavigate } from 'react-router'
import { useAuth } from '../hooks/useAuth.js'
// inside Header():
const { user, logout } = useAuth()
const navigate = useNavigate()
async function handleLogout() {
 await logout()
 navigate('/')
}
// inside <nav>, after the Cart link:
{user ? (
 <>
 <span className="user-name">Hi, {user.displayName || user.email}</span>
 <button type="button" className="link" onClick={handleLogout}>Log out</button>
 </>
) : (
 <NavLink to="/login">Log in</NavLink>
)}