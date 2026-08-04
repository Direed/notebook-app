import styles from './styles.module.css';
import {Outlet} from "react-router";

export default function AuthRoute() {


    return (
        <div className={styles.layout}>
            <Outlet />
        </div>
    )
}