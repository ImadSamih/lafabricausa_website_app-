import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Outfit, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
})

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'La Fabrica USA | APP',
  description: 'A performance gym in Agadir for people who refuse to stay the same. Book coaching, recovery, and shop through the La Fabrica app.',
  generator: 'La Fabrica USA',
}

export const viewport: Viewport = {
  colorScheme: 'dark',
  themeColor: '#0f100a',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="bg-background">
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){function bad(n){return n==='bis_skin_checked'||n==='bis_register'||n==='bis_disable'||n.indexOf('__processed_')===0;}function clean(n){var els=n.nodeType===1?[n].concat(Array.prototype.slice.call(n.querySelectorAll('*'))):n.querySelectorAll?Array.prototype.slice.call(n.querySelectorAll('*')):[];for(var i=0;i<els.length;i++){var a=els[i].attributes;for(var j=a.length-1;j>=0;j--){if(bad(a[j].name))els[i].removeAttribute(a[j].name);}}}function scan(){var all=document.getElementsByTagName('*');for(var i=0;i<all.length;i++){var a=all[i].attributes;for(var j=a.length-1;j>=0;j--){if(bad(a[j].name))all[i].removeAttribute(a[j].name);}}}try{scan();var mo=new MutationObserver(function(muts){for(var i=0;i<muts.length;i++){var m=muts[i];if(m.type==='attributes'&&bad(m.attributeName))m.target.removeAttribute(m.attributeName);for(var j=0;j<m.addedNodes.length;j++){if(m.addedNodes[j].nodeType===1)clean(m.addedNodes[j]);}}});mo.observe(document.documentElement,{childList:true,subtree:true,attributes:true});setTimeout(function(){mo.disconnect();},8000);}catch(err){}})();` }} />
      </head>
      <body className={`${plusJakartaSans.variable} ${outfit.variable} antialiased`}>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

