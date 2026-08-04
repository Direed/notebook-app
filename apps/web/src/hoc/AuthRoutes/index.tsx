import styles from './styles.module.css';
import {Outlet, useNavigate} from "react-router";
import {useEffect} from "react";

export default function AuthRoutes() {
    const navigate = useNavigate();

    useEffect(() => {
        cookieStore.get('token').then(res => console.log(res));
        const user = JSON.parse(localStorage.getItem('user'));

        if(!user?.id) {
            navigate('/login')
        }
    }, [])


    return (
        <div className={styles.layout}>
            <Outlet />
        </div>
    )
}