import { Outlet, useLocation } from "react-router-dom";
import { UsersComponent } from "../components/users-component/UsersComponent";

export const UsersPage = () => {

    const location = useLocation();

    return (
        <div>

            {
                location.pathname === "/users"
                    ? <UsersComponent/>
                    : <Outlet/>
            }

        </div>
    );

};