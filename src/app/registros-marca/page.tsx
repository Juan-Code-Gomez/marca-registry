'use client'

import { useEffect, useState } from 'react'
import { Table, Button, Space, Tag, Card, Popconfirm, message, Modal, Form, Input, Select } from 'antd'
import { EditOutlined, DeleteOutlined, PlusOutlined } from '@ant-design/icons'
import Link from 'next/link'
import AppLayout from '@/components/layout/AppLayout'
import { useAppDispatch, useAppSelector } from '@/store'
import { fetchRegistrosMarca, deleteRegistroMarca, updateRegistroMarca } from '@/features/registros-marca/registroMarcaSlice'
import type { RegistroMarca, UpdateRegistroMarca } from '@/types'
import { formatDate } from '@/utils'

export default function RegistrosMarcaPage() {
  const dispatch = useAppDispatch()
  const { items, loading, error } = useAppSelector(state => state.registrosMarca)
  
  // Estado para el modal de edición
  const [editModalVisible, setEditModalVisible] = useState(false)
  const [editingRecord, setEditingRecord] = useState<RegistroMarca | null>(null)
  const [editForm] = Form.useForm()

  useEffect(() => {
    dispatch(fetchRegistrosMarca())
  }, [dispatch])

  const handleDelete = async (id: number) => {
    try {
      await dispatch(deleteRegistroMarca(id)).unwrap()
      message.success('Registro eliminado exitosamente')
    } catch (error) {
      message.error('Error al eliminar el registro')
    }
  }

  const handleEdit = (record: RegistroMarca) => {
    setEditingRecord(record)
    editForm.setFieldsValue({
      marca: record.marca,
      titular: record.titular,
      estado: record.estado,
    })
    setEditModalVisible(true)
  }

  const handleEditSubmit = async () => {
    try {
      const values = await editForm.validateFields()
      if (editingRecord) {
        const updateData: UpdateRegistroMarca = {
          marca: values.marca,
          titular: values.titular,
          estado: values.estado,
        }
        await dispatch(updateRegistroMarca({ id: editingRecord.id, data: updateData })).unwrap()
        message.success('Registro actualizado exitosamente')
        setEditModalVisible(false)
        setEditingRecord(null)
        editForm.resetFields()
      }
    } catch (error) {
      message.error('Error al actualizar el registro')
    }
  }

  const handleEditCancel = () => {
    setEditModalVisible(false)
    setEditingRecord(null)
    editForm.resetFields()
  }

  const getEstadoColor = (estado: string) => {
    const colors = {
      'en_tramite': 'processing',
      'aprobado': 'success',
      'rechazado': 'error',
      'pendiente': 'warning',
    }
    return colors[estado as keyof typeof colors] || 'default'
  }

  const getEstadoText = (estado: string) => {
    const texts = {
      'en_tramite': 'En Trámite',
      'aprobado': 'Aprobado',
      'rechazado': 'Rechazado',
      'pendiente': 'Pendiente',
    }
    return texts[estado as keyof typeof texts] || estado
  }

  const columns = [
    {
      title: 'Marca',
      dataIndex: 'marca',
      key: 'marca',
      render: (text: string) => <strong>{text}</strong>,
    },
    {
      title: 'Titular',
      dataIndex: 'titular',
      key: 'titular',
    },
    {
      title: 'Estado',
      dataIndex: 'estado',
      key: 'estado',
      render: (estado: string) => (
        <Tag color={getEstadoColor(estado)}>
          {getEstadoText(estado)}
        </Tag>
      ),
    },
    {
      title: 'Fecha de Creación',
      dataIndex: 'fecha_creacion',
      key: 'fecha_creacion',
      render: (fecha: string) => formatDate(fecha),
    },
    {
      title: 'Acciones',
      key: 'acciones',
      render: (_: any, record: RegistroMarca) => (
        <Space size="middle">
          <Button
            type="primary"
            icon={<EditOutlined />}
            size="small"
            style={{ backgroundColor: '#52c41a', borderColor: '#52c41a' }}
            onClick={() => handleEdit(record)}
          >
            Actualizar
          </Button>
          <Popconfirm
            title="¿Estás seguro de eliminar este registro?"
            description="Esta acción no se puede deshacer."
            onConfirm={() => handleDelete(record.id)}
            okText="Sí"
            cancelText="No"
            okButtonProps={{ danger: true }}
          >
            <Button
              type="primary"
              danger
              icon={<DeleteOutlined />}
              size="small"
            >
              Eliminar
            </Button>
          </Popconfirm>
        </Space>
      ),
    },
  ]

  if (error) {
    message.error(error)
  }

  return (
    <AppLayout>
      <Card>
        <div style={{ 
          display: 'flex', 
          justifyContent: 'space-between', 
          alignItems: 'center', 
          marginBottom: '24px' 
        }}>
          <h1 style={{ margin: 0, fontSize: '24px', fontWeight: 'bold' }}>
            Registros de Marca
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

        <Table
          columns={columns}
          dataSource={items}
          loading={loading}
          rowKey="id"
          pagination={{
            pageSize: 10,
            showSizeChanger: true,
            showQuickJumper: true,
            showTotal: (total, range) => 
              `${range[0]}-${range[1]} de ${total} registros`,
          }}
          scroll={{ x: 800 }}
        />
      </Card>

      {/* Modal de Edición */}
      <Modal
        title="Actualizar Registro de Marca"
        open={editModalVisible}
        onOk={handleEditSubmit}
        onCancel={handleEditCancel}
        okText="Actualizar"
        cancelText="Cancelar"
        confirmLoading={loading}
      >
        <Form
          form={editForm}
          layout="vertical"
        >
          <Form.Item
            label="Nombre de la Marca"
            name="marca"
            rules={[
              { required: true, message: 'El nombre de la marca es requerido' },
              { min: 2, message: 'El nombre debe tener al menos 2 caracteres' }
            ]}
          >
            <Input placeholder="Ingrese el nombre de la marca" />
          </Form.Item>

          <Form.Item
            label="Titular"
            name="titular"
            rules={[
              { required: true, message: 'El titular es requerido' },
              { min: 2, message: 'El titular debe tener al menos 2 caracteres' }
            ]}
          >
            <Input placeholder="Ingrese el nombre del titular" />
          </Form.Item>

          <Form.Item
            label="Estado"
            name="estado"
            rules={[{ required: true, message: 'El estado es requerido' }]}
          >
            <Select placeholder="Seleccione el estado">
              <Select.Option value="pendiente">Pendiente</Select.Option>
              <Select.Option value="en_tramite">En Trámite</Select.Option>
              <Select.Option value="aprobado">Aprobado</Select.Option>
              <Select.Option value="rechazado">Rechazado</Select.Option>
            </Select>
          </Form.Item>
        </Form>
      </Modal>
    </AppLayout>
  )
}
