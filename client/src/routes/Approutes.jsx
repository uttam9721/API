
import { BrowserRouter, Routes, Route } from "react-router-dom";

// import DashboardLayout from "../components/DashboardLayout";
import Dashboard from "../components/Dashboard";
import Matches from "../components/Matches";
import Profile from "../components/Profile";
import Layout from "../layout/Layout";
import Chat from "../components/Chat";
import Login from "../components/Login";
import Register from "../components/Register";

const Approutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="matches" element={<Matches />} />
          <Route path="chats" element={<Chat />} />
          <Route path="profile" element={<Profile />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default Approutes;
