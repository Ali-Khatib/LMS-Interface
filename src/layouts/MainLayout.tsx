import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Button } from 'antd';
import { LeftOutlined, RightOutlined } from '@ant-design/icons';
import Sidebar from '../components/Sidebar';
import '../App.css';

function MainLayout() {
    const [collapsed, setCollapsed] = useState(false);

    return (
        <div className="dashboard">

            <div className={`sidebar-wrapper ${collapsed ? 'collapsed' : ''}`}>

                <div className="sidebar-content">
                    <Sidebar />
                </div>

                <Button
                    className="sidebar-toggle"
                    shape="circle"
                    aria-label={collapsed ? 'Open sidebar' : 'Close sidebar'}
                    aria-expanded={!collapsed}
                    onClick={() => setCollapsed(!collapsed)}
                    icon={collapsed ? <RightOutlined /> : <LeftOutlined />}
                />

            </div>

            <main className="main-content">
                <Outlet />
            </main>

        </div>
    );
}

export default MainLayout;