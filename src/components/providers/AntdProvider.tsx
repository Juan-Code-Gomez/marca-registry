'use client'

import { ConfigProvider } from 'antd'
import esES from 'antd/es/locale/es_ES'

interface AntdProviderProps {
  children: React.ReactNode
}

export default function AntdProvider({ children }: AntdProviderProps) {
  return (
    <ConfigProvider
      locale={esES}
      theme={{
        token: {
          // Configuración del tema personalizado
          colorPrimary: '#ff4d4f', // Color rojo como en los mockups
          borderRadius: 6,
        },
        components: {
          Button: {
            borderRadius: 6,
          },
          Input: {
            borderRadius: 6,
          },
          Select: {
            borderRadius: 6,
          },
          Table: {
            borderRadius: 6,
          },
        },
      }}
    >
      {children}
    </ConfigProvider>
  )
}
