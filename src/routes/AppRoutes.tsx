import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { paths } from "./path";
import { ProtectedRoutes } from "./ProtectRoutes"; 
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Dashboard from "../pages/Dashboard/Dashboard";
import Condominios from "../pages/Condominios/Condominios";
import Despesas from "../pages/Despesas/Despesas";


export const AppRoutes = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path={paths.home} element={<Navigate to={paths.login} replace />} />
                <Route path={paths.login} element={<Login />} />
                <Route path={paths.register} element={<Register />} />
                <Route path={paths.dashboard} element={<ProtectedRoutes><Dashboard /></ProtectedRoutes>} />
                <Route path={paths.editProfile} element={<ProtectedRoutes><div>Edit Profile - Em desenvolvimento</div></ProtectedRoutes>} />
                <Route path={paths.condominios} element={<ProtectedRoutes><Condominios /></ProtectedRoutes>} />
                <Route path={paths.despesas} element={<ProtectedRoutes><Despesas /></ProtectedRoutes>} />
            </Routes>
        </BrowserRouter>
    )
}