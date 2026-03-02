import { Navigate, Route, Routes } from "react-router-dom";
import Home from "../auth/Home/Home";
import CustomSideBar from "../auth/components/CustomSideBar";
import Login from "../Public/Login";
import Register from "../Public/Register";
import User from "../Public/User";
import Response201 from "../ServsResponse/Response/Response201";
import Response200 from "../ServsResponse/Response/Response200";

export default function AuthRouter() {
    return (<main className="row m-0">
        <CustomSideBar />

        <div className="col-10 p-4">
            <Routes>
                <Route path="/" element={<Navigate to="/home" />} />
                <Route path="/auth/home" element={<Home to="/auth/home" />} />
                <Route path="/auth/login" element={<Login />} />
                <Route path="/auth/register" element={<Register />} />
                <Route path="/auth/user" element={<User />} />

                {/*CALLBACK*/}
                <Route path="/user" element={<Error401 />} />
                <Route path="*" element={<Error403 />} />
                <Route path="/auth/*" element={<Response201 />} />
                <Route path="/home" element={<Response200 />} />

            </Routes>
        </div>

    </main>)
}