import { Outlet, Navigate } from "react-router-dom"

const authlayout = () => {
    const isauthenticated = false;

    return (
        <>
            {isauthenticated ? (
                <Navigate to='/' />
            ) : (
                <>
                    <section className="flex flex-1 justify-center items-center flex-col py-10">
                        <Outlet />
                    </section>

                    <img src="/assets/images/side-img.svg" alt="log" className="hidden xl:block h-screen w-1/2 object-cover bg-no-repeat" />
                </>
            )
            }
        </>
    )
}

export default authlayout