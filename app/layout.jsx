import './globals.css'

export const metadata = {
  title: '毛球澡堂｜给毛孩子一场舒服的洗护',
}

export const viewport = {
  themeColor: '#f7f4ed',
}

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  )
}
