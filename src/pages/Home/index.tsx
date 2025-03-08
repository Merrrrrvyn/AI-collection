import { navData } from '@/assets/nav-data'
import { PieChartOutlined } from '@ant-design/icons'
import { Layout, Menu, MenuProps } from 'antd'
import React, { useState } from 'react'
import { Outlet } from 'react-router-dom'
import './index.scss'

const { Content, Sider } = Layout

type MenuItem = Required<MenuProps>['items'][number]

function getItem(label: React.ReactNode, key: React.Key, icon?: React.ReactNode, children?: MenuItem[]): MenuItem {
  return {
    key,
    icon,
    children,
    label,
  } as MenuItem
}

// 有多层,请使用递归
const items: MenuItem[] = navData.map((item) => {
  return getItem(
    item.label,
    item.key,
    item.icon ? React.createElement(item.icon) : <PieChartOutlined />,
    item.children?.map((child) => getItem(child.label, child.key)),
  )
})

export default function Home() {
  const [collapsed, setCollapsed] = useState(false)

  function goPage(path: string) {
    const target = document.getElementById(path)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        style={{
          overflow: 'auto',
          height: '100vh',
        }}
        collapsible={false}
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}>
        <div className="logo">
          <div className="image">
            <img src="/logo.png" alt="进阶思维" />
          </div>
          <div className="desc">AI工具集</div>
        </div>
        <Menu
          theme="dark"
          defaultSelectedKeys={['1']}
          mode="inline"
          items={items}
          onClick={(e) => {
            goPage(e.key)
          }}
        />
      </Sider>
      <Layout style={{ height: '100vh', overflowY: 'auto', padding: '20px 0 20px 10px' }}>
        <Content id="AI工具集" style={{ margin: '0 16px' }}>
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  )
}
