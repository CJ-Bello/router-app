import { Routes, Route } from "react-router-dom";

import Layout from "./Components/Layout";

import Home from "./Pages/Home";
import About from "./Pages/About";
import Contact from "./Pages/Contact";
import Users from "./Pages/Users";
import UserPage from "./Pages/UserPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />

        <Route path="about" element={<About />} />

        <Route path="contact" element={<Contact />} />

        <Route path="users" element={<Users />} />

        <Route path="users/:id" element={<UserPage />} />
      </Route>
    </Routes>
  );
}

export default App;