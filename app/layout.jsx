import './globals.css';
import {ThemeToggle} from './theme';
export const metadata={title:'PSB Pro | Bantu Beres',description:'Penerimaan siswa baru, lebih tertata.'};
export default function Layout({children}){return <html lang="id" suppressHydrationWarning><body><div className="theme-control"><ThemeToggle/></div>{children}</body></html>;}
