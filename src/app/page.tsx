'use client'

import AppLayout from '@/components/layout/AppLayout'
import { Button, Card, Statistic, Row, Col } from 'antd'
import { PlusOutlined, FileTextOutlined, CheckCircleOutlined, ClockCircleOutlined } from '@ant-design/icons'
import Link from 'next/link'

export default function HomePage() {
  return (
    <AppLayout>
      <div>
        <div style={{ marginBottom: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold', margin: 0 }}>
            Panel de Control - Registro de Marcas
          </h1>
          <Button 
            type="primary" 
            size="large" 
            icon={<PlusOutlined />}
            style={{ backgroundColor: '#ff4d4f', borderColor: '#ff4d4f' }}
          >
            <Link href="/registros-marca/crear" style={{ color: 'white', textDecoration: 'none' }}>
              Nuevo Registro
            </Link>
          </Button>
        </div>

        <Row gutter={[16, 16]} style={{ marginBottom: '24px' }}>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="Total de Registros"
                value={0}
                prefix={<FileTextOutlined />}
                valueStyle={{ color: '#3f8600' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="En Trámite"
                value={0}
                prefix={<ClockCircleOutlined />}
                valueStyle={{ color: '#faad14' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="Aprobados"
                value={0}
                prefix={<CheckCircleOutlined />}
                valueStyle={{ color: '#52c41a' }}
              />
            </Card>
          </Col>
          <Col xs={24} sm={12} md={6}>
            <Card>
              <Statistic
                title="Pendientes"
                value={0}
                prefix={<ClockCircleOutlined />}
                valueStyle={{ color: '#ff4d4f' }}
              />
            </Card>
          </Col>
        </Row>

        <Card title="Acciones Rápidas">
          <Row gutter={[16, 16]}>
            <Col xs={24} md={12}>
              <Card 
                hoverable
                style={{ textAlign: 'center' }}
              >
                <FileTextOutlined style={{ fontSize: '48px', color: '#ff4d4f', marginBottom: '16px' }} />
                <h3>Ver Todos los Registros</h3>
                <p>Administra y revisa todos los registros de marca existentes</p>
                <Button type="primary" style={{ backgroundColor: '#ff4d4f', borderColor: '#ff4d4f' }}>
                  <Link href="/registros-marca" style={{ color: 'white', textDecoration: 'none' }}>
                    Ver Registros
                  </Link>
                </Button>
              </Card>
            </Col>
            <Col xs={24} md={12}>
              <Card 
                hoverable
                style={{ textAlign: 'center' }}
              >
                <PlusOutlined style={{ fontSize: '48px', color: '#52c41a', marginBottom: '16px' }} />
                <h3>Crear Nuevo Registro</h3>
                <p>Inicia el proceso de registro de una nueva marca comercial</p>
                <Button type="primary" style={{ backgroundColor: '#52c41a', borderColor: '#52c41a' }}>
                  <Link href="/registros-marca/crear" style={{ color: 'white', textDecoration: 'none' }}>
                    Crear Registro
                  </Link>
                </Button>
              </Card>
            </Col>
          </Row>
        </Card>
      </div>
    </AppLayout>
  )
}
