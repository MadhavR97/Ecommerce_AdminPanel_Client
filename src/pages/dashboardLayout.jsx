import React, { useState } from 'react'
import Sidebar from '../components/sidebar'
import Header from '../components/header'

function DashboardLayout({ children }) {
    const [toggleSidebar, setToggleSidebar] = useState(true)

    return (
        <div className='w-full h-screen flex bg-[#F6F7FB] overflow-hidden'>
            <Sidebar toggleSidebar={toggleSidebar} setToggleSidebar={setToggleSidebar} />

            <div className='flex flex-col flex-1 min-w-0 h-full transition-all duration-300'>
                <Header toggleSidebar={toggleSidebar} setToggleSidebar={setToggleSidebar} />

                <main className='flex-1 w-full overflow-y-auto p-4 sm:p-6 lg:p-8'>
                    <div className='max-w-7xl mx-auto w-full'>
                        {children}
                    </div>
                </main>
            </div>
        </div>
    )
}

export default DashboardLayout
