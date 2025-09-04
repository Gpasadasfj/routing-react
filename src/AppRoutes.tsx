import Layout from "./components/Layout";
import { lazy, Suspense } from "react";
import { Home, Contact } from "./components/BasicRoutes";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import User from "./components/DinamicRoutes";
import Searches from "./components/Searches";
import Login from "./components/Login";
import ProtectedRoute from "./ProtectedRoute";
import Admin from "./components/Admin";
import NotFound from "./components/NotFound";

const About = lazy(() => import("./components/BasicRoutes"));

export default function AppRoutes() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route
              path="about"
              element={
                <Suspense fallback={<p>Cargando...</p>}>
                  <About />
                </Suspense>
              }
            />
            <Route index element={<Home />} />
            <Route path="contact" element={<Contact />} />
            <Route path="users/:id" element={<User />} />
            <Route path="search/:query?" element={<Searches />} />
            <Route path="/login" element={<Login />} />
            <Route path="*" element={<NotFound />} />
            <Route
              path="/admin"
              element={
                <ProtectedRoute>
                  <Admin />
                </ProtectedRoute>
              }
            />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
}
