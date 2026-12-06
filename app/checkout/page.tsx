'use client'

import Link from 'next/link'
import { useEffect, useMemo, useState } from 'react'
import { LanguageSwitcher, useI18n } from '../../components/i18n'
import { BRAND_NAME } from '../../lib/brand'

type Item={id:string;product_id:string;name:string;price:number;color:string;size:string;quantity:number;image?:string;note?:string}
type Rate={home_price:number;stop_desk_price:number}
const wilayas=['Adrar','Chlef','Laghouat','Oum El Bouaghi','Batna','Béjaïa','Biskra','Béchar','Blida','Bouira','Tamanrasset','Tébessa','Tlemcen','Tiaret','Tizi Ouzou','Algiers','Djelfa','Jijel','Sétif','Saïda','Skikda','Sidi Bel Abbès','Annaba','Guelma','Constantine','Médéa','Mostaganem','M’Sila','Mascara','Ouargla','Oran','El Bayadh','Illizi','Bordj Bou Arréridj','Boumerdès','El Tarf','Tindouf','Tissemsilt','El Oued','Khenchela','Souk Ahras','Tipaza','Mila','Aïn Defla','Naâma','Aïn Témouchent','Ghardaïa','Relizane']

export default function Checkout(){
 const { t } = useI18n()
 const [items,setItems]=useState<Item[]>([]); const [wilaya,setWilaya]=useState('Algiers'); const [method,setMethod]=useState<'home'|'stop_desk'>('home'); const [rate,setRate]=useState<Rate|null>(null); const [done,setDone]=useState<number|null>(null); const [error,setError]=useState(''); const [loading,setLoading]=useState(false)
 useEffect(()=>{try{setItems(JSON.parse(localStorage.getItem('zank-cart')||'[]'))}catch{}},[])
 useEffect(()=>{fetch(`/api/delivery?wilaya=${encodeURIComponent(wilaya)}`).then(r=>r.ok?r.json():null).then(setRate).catch(()=>setRate(null))},[wilaya])
 const subtotal=useMemo(()=>items.reduce((s,i)=>s+i.price*i.quantity,0),[items]); const delivery=rate?(method==='home'?rate.home_price:rate.stop_desk_price):0; const total=subtotal+delivery
 async function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();setError('');setLoading(true);const f=new FormData(e.currentTarget);const payload={customer_name:f.get('customer_name'),phone:f.get('phone'),email:f.get('email')||null,wilaya,commune:f.get('commune'),address:f.get('address'),delivery_method:method,items:items.map(i=>({product_id:i.product_id,quantity:i.quantity,color:i.color,size:i.size})),notes:f.get('notes')};try{const r=await fetch('/api/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});const data=await r.json();setLoading(false);if(!r.ok){setError(t('checkout.error'));return}localStorage.removeItem('zank-cart');setDone(data.order.order_number)}catch{setLoading(false);setError(t('checkout.error'))}}
 if(done) return <main>
   <header className="header"><div className="container nav"><Link href="/" className="logo">{BRAND_NAME}</Link><LanguageSwitcher /></div></header>
   <div className="container" style={{padding:'110px 0',maxWidth:650,textAlign:'center'}}><span className="kicker">{t('thanks.order')} #{done}</span><h1 style={{fontSize:'clamp(58px,10vw,110px)',letterSpacing:'-.08em',lineHeight:.88}}>{t('thanks.line1')}<br/>{t('thanks.line2')}</h1><p className="muted" style={{lineHeight:1.8}}>{t('thanks.body',{phone:'0798 46 06 04'})}</p><Link className="cta" href="/">{t('thanks.back')}</Link></div>
 </main>
 if(!items.length) return <main>
   <header className="header"><div className="container nav"><Link href="/" className="logo">{BRAND_NAME}</Link><LanguageSwitcher /></div></header>
   <div className="container" style={{padding:'110px 0'}}><div className="empty"><h2 style={{marginTop:0}}>{t('cart.empty')}</h2><Link className="cta" href="/#shop">{t('hero.cta')}</Link></div></div>
 </main>
 return <main>
  <header className="header"><div className="container nav"><Link href="/" className="logo">{BRAND_NAME}</Link><LanguageSwitcher /></div></header>
  <section className="section"><div className="container">
   <p className="muted">{t('checkout.label')}</p>
   <h1 style={{fontSize:'clamp(45px,7vw,90px)',letterSpacing:'-.07em',margin:'5px 0 30px'}}>{t('checkout.heading')}</h1>
   <div className="checkout"><form className="panel" style={{padding:22}} onSubmit={submit}><div className="form">
    <div className="split"><div className="field"><label>{t('checkout.name')}</label><input name="customer_name" required placeholder={t('checkout.name_ph')}/></div><div className="field"><label>{t('checkout.phone')}</label><input name="phone" dir="ltr" required inputMode="tel" placeholder="07 XX XX XX XX"/></div></div>
    <div className="field"><label>{t('checkout.email')}</label><input name="email" dir="ltr" type="email" placeholder="you@example.com"/></div>
    <div className="field"><label>{t('checkout.wilaya')}</label><select value={wilaya} onChange={e=>setWilaya(e.target.value)}>{wilayas.map(w=><option key={w}>{w}</option>)}</select></div>
    <div className="field"><label>{t('checkout.commune')}</label><input name="commune" required placeholder={t('checkout.commune_ph')}/></div>
    <div className="field"><label>{t('checkout.delivery')}</label><div className="split"><button type="button" className={method==='home'?'btn-black':'btn-white'} onClick={()=>setMethod('home')}>{t('checkout.home')} {rate?`· ${rate.home_price.toLocaleString('fr-DZ')} DA`:''}</button><button type="button" className={method==='stop_desk'?'btn-black':'btn-white'} onClick={()=>setMethod('stop_desk')}>{t('checkout.stop')} {rate?`· ${rate.stop_desk_price.toLocaleString('fr-DZ')} DA`:''}</button></div></div>
    <div className="field"><label>{t('checkout.address')}</label><textarea name="address" required rows={4} placeholder={method==='home'?t('checkout.address_home_ph'):t('checkout.address_stop_ph')}/></div>
    <div className="field"><label>{t('checkout.notes')}</label><textarea name="notes" rows={3} placeholder={t('checkout.notes_ph')}/></div>
    {error&&<p style={{color:'#b00020',fontSize:12}}>{error}</p>}
    <div className="panel" style={{padding:16,background:'#fafafa'}}><strong>{t('checkout.cod_title')}</strong><p className="muted" style={{marginBottom:0}}>{t('checkout.cod_body')}</p></div>
    <button className="btn-black" type="submit" disabled={loading||!rate}>{loading?t('checkout.placing'):`${t('checkout.confirm')} · ${total.toLocaleString('fr-DZ')} DA`}</button>
   </div></form>
   <div className="panel summary"><h3 style={{marginTop:0}}>{t('cart.summary')}</h3>{items.map(i=><div className="summary-row" key={i.id}><span>{i.name} × {i.quantity}<br/><small className="muted">{i.color} / {i.size}</small></span><strong>{(i.price*i.quantity).toLocaleString('fr-DZ')} DA</strong></div>)}
    <div className="summary-row"><span>{t('cart.delivery')}</span><strong>{delivery.toLocaleString('fr-DZ')} DA</strong></div>
    <div className="summary-row" style={{fontSize:17,borderBottom:0}}><strong>{t('checkout.total')}</strong><strong>{total.toLocaleString('fr-DZ')} DA</strong></div>
   </div></div>
  </div></section>
 </main>
}
