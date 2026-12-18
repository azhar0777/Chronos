import './globals.css'
import Nav from '@/components/Nav'
export const metadata={title:'CHRONOS — Дүниежүзі тарихы'}
export default function Root({children}:{children:React.ReactNode}){return <html lang="kk"><head><link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@700&family=Inter:wght@400;600&display=swap" rel="stylesheet"/></head><body><Nav/><main>{children}</main></body></html>}
