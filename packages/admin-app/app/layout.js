
import './globals.css';
export default function RootLayout({children}) {
 return (
  <html lang='en'>
   <body>
    <main style={{maxWidth:500,margin:'0 auto',padding:20}}>
      {children}
    </main>
   </body>
  </html>
 );
}
