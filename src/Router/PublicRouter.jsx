import { Navigate, Route, Routes } from "react-router-dom";
import Login from "../Public/Login";
import Register from "../Public/Register";
import User from "../Public/User";
import Response200 from "../ServsResponse/Response/Response200";
import Response201 from "../ServsResponse/Response/Response201";


export default function PublicRouter({ setSession }) {
    return (<>
        <Routes>

            <Route path="/" element={<Navigate to="/login" />} />
            <Route path="/login" element={<Login setSession={setSession} />} />
            <Route path="/register" element={<Register />} />
            <Route path="/user" element={<User />} />

            {/*CALLBACK*/}
            <Route path="/login" element={<Response200 />} />
            <Route path="/register/user" element={<Response201 />} />
            <Route path="/home" element={<Response200 />} />
        </Routes>

    </>)
}