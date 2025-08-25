'use client'

import { useState } from 'react'
import { Steps, Card, Form, Input, Button, Result } from 'antd'
import { CheckCircleOutlined } from '@ant-design/icons'
import { useRouter } from 'next/navigation'
import AppLayout from '@/components/layout/AppLayout'
import { useAppDispatch, useAppSelector } from '@/store'
import { 
  crearRegistroPasoUno, 
  crearRegistroPasoDos,
  resetCreationFlow,
  setCreationData
} from '@/features/registros-marca/registroMarcaSlice'

const { Step } = Steps

export default function CrearRegistroPage() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { creationFlow, loading } = useAppSelector(state => state.registrosMarca)
  const [form] = Form.useForm()

  const handlePasoUno = async (values: { marca: string }) => {
    try {
      await dispatch(crearRegistroPasoUno(values)).unwrap()
      dispatch(setCreationData({ marca: values.marca }))
    } catch (error) {
      console.error('Error en paso 1:', error)
    }
  }

  const handlePasoDos = async (values: { titular: string }) => {
    try {
      if (creationFlow.registroId) {
        await dispatch(crearRegistroPasoDos({
          registro_id: creationFlow.registroId,
          titular: values.titular
        })).unwrap()
        dispatch(setCreationData({ titular: values.titular }))
      }
    } catch (error) {
      console.error('Error en paso 2:', error)
    }
  }

  const handleAtras = () => {
    if (creationFlow.currentStep === 2) {
      // Volver al paso 1
      dispatch(setCreationData(creationFlow.data))
    } else if (creationFlow.currentStep === 3) {
      // Volver al paso 2
      dispatch(setCreationData(creationFlow.data))
    }
  }

  const handleFinalizar = () => {
    dispatch(resetCreationFlow())
    router.push('/registros-marca')
  }

  const renderPasoUno = () => (
    <Card title="Información de la Marca" style={{ maxWidth: 600, margin: '0 auto' }}>
      <Form
        form={form}
        layout="vertical"
        onFinish={handlePasoUno}
        initialValues={{ marca: creationFlow.data.marca }}
      >
        <Form.Item
          name="marca"
          label="Marca a Registrar"
          rules={[
            { required: true, message: 'Por favor ingrese el nombre de la marca' },
            { min: 2, message: 'El nombre debe tener al menos 2 caracteres' }
          ]}
        >
          <Input 
            size="large" 
            placeholder="Ingrese el nombre de la marca"
            style={{ borderRadius: 6 }}
          />
        </Form.Item>
        
        <div style={{ textAlign: 'right', marginTop: 24 }}>
          <Button 
            type="primary" 
            htmlType="submit"
            size="large"
            loading={loading}
            style={{ 
              backgroundColor: '#ff4d4f', 
              borderColor: '#ff4d4f',
              borderRadius: 6
            }}
          >
            Continuar →
          </Button>
        </div>
      </Form>
    </Card>
  )

  const renderPasoDos = () => (
    <Card title="Información del Titular" style={{ maxWidth: 600, margin: '0 auto' }}>
      <Form
        form={form}
        layout="vertical"
        onFinish={handlePasoDos}
        initialValues={{ titular: creationFlow.data.titular }}
      >
        <Form.Item
          name="titular"
          label="Titular de la marca"
          rules={[
            { required: true, message: 'Por favor ingrese el nombre del titular' },
            { min: 2, message: 'El nombre debe tener al menos 2 caracteres' }
          ]}
        >
          <Input 
            size="large" 
            placeholder="Ingrese el nombre del titular"
            style={{ borderRadius: 6 }}
          />
        </Form.Item>
        
        <div style={{ textAlign: 'right', marginTop: 24, display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
          <Button 
            size="large"
            onClick={handleAtras}
            style={{ borderRadius: 6 }}
          >
            Atrás
          </Button>
          <Button 
            type="primary" 
            htmlType="submit"
            size="large"
            loading={loading}
            style={{ 
              backgroundColor: '#ff4d4f', 
              borderColor: '#ff4d4f',
              borderRadius: 6
            }}
          >
            Continuar →
          </Button>
        </div>
      </Form>
    </Card>
  )

  const renderResumen = () => (
    <Card title="Resumen" style={{ maxWidth: 600, margin: '0 auto' }}>
      <div style={{ padding: '24px 0' }}>
        <div style={{ marginBottom: 16 }}>
          <strong>Marca a Registrar:</strong>
          <div style={{ 
            padding: '8px 12px', 
            backgroundColor: '#f5f5f5', 
            borderRadius: 6, 
            marginTop: 8 
          }}>
            {creationFlow.data.marca}
          </div>
        </div>
        
        <div style={{ marginBottom: 24 }}>
          <strong>Titular de la marca:</strong>
          <div style={{ 
            padding: '8px 12px', 
            backgroundColor: '#f5f5f5', 
            borderRadius: 6, 
            marginTop: 8 
          }}>
            {creationFlow.data.titular}
          </div>
        </div>

        <Result
          icon={<CheckCircleOutlined style={{ color: '#52c41a' }} />}
          title="¡Registro creado exitosamente!"
          subTitle="Su registro de marca ha sido creado y está en estado 'En Trámite'"
        />
        
        <div style={{ textAlign: 'center', marginTop: 24, display: 'flex', gap: 12, justifyContent: 'center' }}>
          <Button 
            size="large"
            onClick={handleAtras}
            style={{ borderRadius: 6 }}
          >
            Atrás
          </Button>
          <Button 
            type="primary" 
            size="large"
            onClick={handleFinalizar}
            style={{ 
              backgroundColor: '#ff4d4f', 
              borderColor: '#ff4d4f',
              borderRadius: 6
            }}
          >
            Crear
          </Button>
        </div>
      </div>
    </Card>
  )

  return (
    <AppLayout>
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        <div style={{ marginBottom: 32 }}>
          <Steps 
            current={creationFlow.currentStep - 1}
            className="creation-stepper"
            style={{ marginBottom: 24 }}
          >
            <Step title="Información de la Marca" />
            <Step title="Información del Titular" />
            <Step title="Resumen" />
          </Steps>
        </div>

        {creationFlow.currentStep === 1 && renderPasoUno()}
        {creationFlow.currentStep === 2 && renderPasoDos()}
        {creationFlow.currentStep === 3 && renderResumen()}
      </div>
    </AppLayout>
  )
}
