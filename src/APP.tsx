import { Route, Routes } from 'react-router-dom';
import SigninForm from './_auth/forms/SigninForm'; // Ensure this file exists
import SignupForm from './_auth/forms/SignupForm'; // Ensure this file exists
import AuthLayout from './_auth/authlayout'; // Ensure this file exists
import RootLayout from './_root/rootlayout'; // Ensure this file exists
import { home } from './_root/pages'; // Ensure this file exists
import "./globals.css"; // Ensure this file exists and is correctly linked
import { Home } from 'lucide-react';

const APP = () => {
    return (
        <main className='flex h-screen'>
            <Routes>
                <Route element={<AuthLayout />}>
                    <Route path='/sign-in' element={<SigninForm />} />
                    <Route path='/sign-up' element={<SignupForm />} />
                </Route>
                <Route element={<RootLayout />}>
                    <Route index element={<Home />} /> {/* Ensure Home is defined correctly */}
                </Route>
            </Routes>
        </main>
    )
}

export default APP;