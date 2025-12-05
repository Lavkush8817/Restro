
import Link from 'next/link';
export default function Home(){
 return (
  <div>
   <h1>Welcome to QR Ordering</h1>
   <Link href='/menu'>Start Ordering →</Link>
  </div>
 );
}
