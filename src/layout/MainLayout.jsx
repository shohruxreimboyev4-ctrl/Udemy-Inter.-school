import React from 'react'
import { Layout, Avatar } from 'antd'
import { Link, useLocation } from 'react-router-dom'
import api from '../api/teachersApi'

const { Header, Sider, Content } = Layout

const NavItem = ({ to, icon, label, active }) => (
  <Link to={to} className={"nav-item" + (active ? ' active' : '')}>
    <span className="nav-icon">{icon}</span>
    <span className="nav-label">{label}</span>
    {active && <span className="nav-arrow">›</span>}
  </Link>
)

const MainLayout = ({ children }) => {
  const location = useLocation()
  const selected = location.pathname.split('/')[1] || 'teachers'

  // show global empty image when there are no teachers stored
  const hasTeachers = api.getTeachers().length > 0

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider width={260} style={{ background: '#102246', padding: 20 }}>
        <div className="brand-wrapper">
          <div className="brand-logo">M</div>
          <div className="brand-text">Udemy Inter. school</div>
        </div>

        <nav className="sidebar-nav">
          <NavItem to="/dashboard" label="Dashboard" active={selected === 'dashboard'} icon={<span className="icon">🏠</span>} />
          <NavItem to="/teachers" label="Teachers" active={selected === 'teachers'} icon={<span className="icon">👩‍🏫</span>} />
          <NavItem to="/students" label="Students" active={selected === 'students'} icon={<span className="icon">🎓</span>} />
          <NavItem to="/billing" label="Billing" active={selected === 'billing'} icon={<span className="icon">🏛️</span>} />
          <NavItem to="/settings" label="Settings and profile" active={selected === 'settings'} icon={<span className="icon">⚙️</span>} />

          <div style={{ flex: 1 }} />
          <div className="features-row">
            <NavItem to="#" label="Features" active={false} icon={<span className="icon">🏫</span>} />
            <span className="badge-new">NEW</span>
          </div>
        </nav>
      </Sider>

      <Layout>
        <Header className="app-header">
          <div className="header-right">
            <span className="bell">🔔</span>
            <span className="logout">Log out</span>
          </div>
        </Header>
        <Content className="app-content">
          {!hasTeachers && (
            <img src="/src/assets/img/empty-animal.svg" alt="empty" className="global-empty" />
          )}

          <div className="app-container">
            {children}
          </div>
        </Content>
      </Layout>
    </Layout>
  )
}

export default MainLayout
