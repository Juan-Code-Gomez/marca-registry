'use client'

import { Layout, Menu, Typography } from 'antd'
import { HomeOutlined, TagOutlined } from '@ant-design/icons'
import { usePathname } from 'next/navigation'
import Link from 'next/link'

const { Header, Sider, Content } = Layout
const { Title } = Typography

interface AppLayoutProps {
  children: React.ReactNode
}

export default function AppLayout({ children }: AppLayoutProps) {
  const pathname = usePathname()

  const menuItems = [
    {
      key: '/',
      icon: <HomeOutlined />,
      label: <Link href="/">Dashboard</Link>,
    },
    {
      key: '/registros-marca-menu',
      icon: <TagOutlined />,
      label: 'Registro de Marca',
      children: [
        {
          key: '/registros-marca',
          label: <Link href="/registros-marca">Lista de Registros</Link>,
        },
        {
          key: '/registros-marca/crear',
          label: <Link href="/registros-marca/crear">Nuevo Registro</Link>,
        },
      ],
    },
  ]

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        width={250}
        style={{
          background: '#fff',
          borderRight: '1px solid #f0f0f0',
        }}
        breakpoint="lg"
        collapsedWidth="0"
      >
        <div style={{ padding: '16px', borderBottom: '1px solid #f0f0f0' }}>
          <Title level={4} style={{ margin: 0, color: '#ff4d4f' }}>
            Panel
          </Title>
        </div>
        <Menu
          mode="inline"
          selectedKeys={[pathname]}
          defaultOpenKeys={['/registros-marca']}
          style={{ border: 'none', paddingTop: '16px' }}
          items={menuItems}
        />
      </Sider>
      
      <Layout>
        <Header
          style={{
            background: '#ff6b6b',
            padding: '0 24px',
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <Title level={3} style={{ color: 'white', margin: 0 }}>
            Servicios/Registro de Marca
          </Title>
        </Header>
        
        <Content
          style={{
            margin: '24px',
            padding: '24px',
            background: '#fff',
            borderRadius: '8px',
            minHeight: 'calc(100vh - 112px)',
          }}
        >
          {children}
        </Content>
      </Layout>
    </Layout>
  )
}
