/* eslint-disable react/no-unescaped-entities */
import Link from 'next/link'
import type {Metadata} from 'next'

type Kind='homes'|'auto'
const photos={
  homeHero:'/images/garza-demo/1600596542815-ffad4c1539a9.jpg',
  home1:'/images/garza-demo/1600607687939-ce8a6c25118c.jpg',
  home2:'/images/garza-demo/1600585154340-be6161a56a0c.jpg',
  home3:'/images/garza-demo/1568605114967-8130f3a36994.jpg',
  autoHero:'/images/garza-demo/1503376780353-7e6692767b70.jpg',
  auto1:'/images/garza-demo/1549317661-bd32c8ce0db2.jpg',
  auto2:'/images/garza-demo/1552519507-da3b142c6e3d.jpg',
  auto3:'/images/garza-demo/1519641471654-76ce0107ad1b.jpg'
}
const homeCards=[
  {title:'The Magnolia',subtitle:'Spacious family living',spec:'3 beds  Â·  2 baths  Â·  1,680 sq ft',image:photos.home1,tag:'FAMILY FAVORITE'},
  {title:'The Pinehurst',subtitle:'Easy, open-plan comfort',spec:'3 beds  Â·  2 baths  Â·  1,456 sq ft',image:photos.home2,tag:'POPULAR PLAN'},
  {title:'The Heritage',subtitle:'Room to make it yours',spec:'4 beds  Â·  2 baths  Â·  2,048 sq ft',image:photos.home3,tag:'LAND + HOME'}
]
const autoCards=[
  {title:'Featured Pickup',subtitle:'Built for the road ahead',spec:'Trucks  Â·  Sample inventory',image:photos.auto1,tag:'TRUCKS'},
  {title:'Sport & Performance',subtitle:'Find your next drive',spec:'Cars  Â·  Sample inventory',image:photos.auto2,tag:'CARS'},
  {title:'Family SUV',subtitle:'Room for the whole crew',spec:'SUVs  Â·  Sample inventory',image:photos.auto3,tag:'SUVS'}
]
export function GarzaDemo({kind}:{kind:Kind}){
  const homes=kind==='homes'
  const name=homes?'Garza Mobile Home Sales':'Garza Auto Sales'
  const cards=homes?homeCards:autoCards
  const image=homes?photos.homeHero:photos.autoHero
  const accent=homes?'#b91c1c':'#e11d2e'
  const root=homes?'/demos/garza-homes':'/demos/garza-auto'
  return <div className={homes?'garza-demo garza-homes':'garza-demo garza-auto'} style={{background:homes?'#f5f6f8':'#0b1017',color:homes?'#13243a':'white',fontFamily:'Arial, Helvetica, sans-serif',minHeight:'100vh'}}>
    <style>{`
      body:has(.garza-demo) > * > body > header,body:has(.garza-demo) > * > body > footer{display:none}
      body:has(.garza-demo) header.sticky,body:has(.garza-demo) footer.border-t{display:none!important}
      .garza-demo *{box-sizing:border-box}
      .garza-demo .garza-nav{display:flex;align-items:center;justify-content:space-between;gap:18px;max-width:1300px;margin:auto;padding:19px 28px}
      .garza-demo .garza-links{display:flex;gap:28px;align-items:center;flex-wrap:wrap}
      .garza-demo .garza-links a{font-weight:700;font-size:14px;text-decoration:none;color:inherit}
      .garza-demo .garza-hero{min-height:500px;background-size:cover;background-position:center;display:flex;align-items:center}
      .garza-demo .garza-content{max-width:1300px;margin:auto;width:100%;padding:76px 30px}
      .garza-demo .garza-hero h1{font-size:clamp(40px,6vw,77px);font-weight:900;letter-spacing:-.05em;line-height:1.03;max-width:770px;margin:18px 0}
      .garza-demo .garza-btn{display:inline-flex;padding:16px 25px;border-radius:9px;background:#c81725;color:white;text-decoration:none;font-weight:800;align-items:center;justify-content:center}
      .garza-demo .garza-btn-alt{background:transparent;border:2px solid white}
      .garza-demo .garza-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}
      .garza-demo .garza-card{overflow:hidden;border-radius:17px;background:white;color:#13243a;box-shadow:0 8px 26px #00000018}
      .garza-demo .garza-card img{width:100%;height:220px;object-fit:cover}
      .garza-demo .garza-card-inner{padding:21px}
      .garza-demo .garza-tag{display:inline-block;background:#c81725;color:white;font-weight:800;font-size:10px;letter-spacing:.12em;padding:7px 11px;border-radius:4px}
      .garza-demo .garza-section{max-width:1300px;margin:auto;padding:65px 28px}
      .garza-demo .garza-section h2{font-size:clamp(29px,4vw,44px);font-weight:900;letter-spacing:-.035em}
      .garza-demo .garza-perks{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;max-width:1300px;margin:auto;padding:24px 28px}
      .garza-demo .garza-perks div{font-weight:800;font-size:15px;text-align:center;padding:13px 8px}
      .garza-demo .garza-perks span{display:block;font-size:28px;margin-bottom:10px}
      @media(max-width:760px){.garza-demo .garza-nav{padding:15px 18px}.garza-demo .garza-links{display:none}.garza-demo .garza-hero{min-height:510px}.garza-demo .garza-content{padding:64px 23px}.garza-demo .garza-grid{grid-template-columns:1fr}.garza-demo .garza-perks{grid-template-columns:repeat(2,1fr)}.garza-demo .garza-card img{height:230px}}
    `}</style>
    <div style={{background:homes?'#14263e':'#090e14',color:'white',fontSize:12,padding:'10px 24px',textAlign:'center',letterSpacing:'.04em'}}>
      SYFERNETICS CONCEPT DEMONSTRATION â€” NOT AN OFFICIAL GARZA WEBSITE Â· Sample listings and images
    </div>
    <header style={{background:homes?'white':'#0b1017',color:homes?'#14263e':'white',borderBottom:'1px solid #9993'}}>
      <div className="garza-nav">
        <Link href={root} style={{display:'flex',alignItems:'center',gap:12,textDecoration:'none',color:'inherit'}}>
          <div style={{height:48,width:48,borderRadius:11,background:accent,color:'white',display:'grid',placeItems:'center',fontWeight:900,fontSize:28}}>G</div>
          <div><div style={{fontWeight:900,fontSize:22,lineHeight:1.1,letterSpacing:'-.04em'}}>GARZA</div><div style={{fontWeight:700,fontSize:11,letterSpacing:'.12em'}}>{homes?'MOBILE HOME SALES':'AUTO SALES'}</div></div>
        </Link>
        <nav className="garza-links"><a href="#inventory">{homes?'Explore Homes':'Inventory'}</a><a href="#services">{homes?'Land + Home':'Financing'}</a><a href="#about">Why Garza</a><a href="#contact">Contact</a></nav>
        <a href="#contact" className="garza-btn" style={{padding:'12px 17px',fontSize:13}}>{homes?'Schedule a Tour':'Get in Touch'}</a>
      </div>
    </header>
    <section className="garza-hero" style={{backgroundImage:`linear-gradient(90deg,rgba(7,18,30,.94),rgba(7,18,30,.62) 50%,rgba(7,18,30,.10)),url("${image}")`,color:'white'}}>
      <div className="garza-content">
        <div style={{fontWeight:800,letterSpacing:'.18em',fontSize:12,color:'#fda4a4'}}>{homes?'WELCOME HOME Â· MIDDLE GEORGIA':'DRIVE SOMETHING GREAT Â· MIDDLE GEORGIA'}</div>
        <h1>{homes?<>Your next chapter starts <span style={{color:'#ff6670'}}>at home.</span></>:<>Find a vehicle that <span style={{color:'#ff6670'}}>moves you.</span></>}</h1>
        <p style={{fontSize:20,maxWidth:590,lineHeight:1.5,color:'#e5e7eb'}}>{homes?'Explore manufactured homes, land-home packages, and rental possibilities. A better way to picture what comes next.':'Browse quality pre-owned cars, trucks, and SUVs. A straightforward, modern way to shop for your next ride.'}</p>
        <div style={{display:'flex',flexWrap:'wrap',gap:13,marginTop:30}}><a href="#inventory" className="garza-btn">{homes?'Explore Our Homes':'Explore Inventory'} â†’</a><a href="#contact" className="garza-btn garza-btn-alt">{homes?'Plan a Visit':'Ask a Question'}</a></div>
      </div>
    </section>
    <div style={{background:homes?'#14263e':'#131e2b',color:'white'}}>
      <div className="garza-perks">{(homes?[['âŒ‚','Manufactured Homes'],['â—‡','Land + Home Packages'],['âœ¦','Rental Options'],['â™¡','Local Service']]:[['âœ“','Quality Selection'],['â†—','Financing Conversations'],['â‡„','Trade-In Options'],['â˜…','Friendly Service']]).map(([ic,t])=><div key={t}><span style={{color:'#fb7185'}}>{ic}</span>{t}</div>)}</div>
    </div>
    <section id="inventory" className="garza-section">
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'end',gap:16,marginBottom:25,flexWrap:'wrap'}}>
        <div><p style={{color:accent,fontWeight:900,fontSize:12,letterSpacing:'.17em'}}>EXPLORE THE POSSIBILITIES</p><h2>{homes?'Find a place to call yours':'Featured vehicles'}</h2><p style={{opacity:.7,marginTop:8}}>Illustrative listings for this Syfernetics design preview.</p></div>
        <a href="#contact" style={{color:accent,fontWeight:800,textDecoration:'none'}}>Ask about availability â†’</a>
      </div>
      <div className="garza-grid">{cards.map(c=><article key={c.title} className="garza-card"><div style={{position:'relative'}}><img src={c.image} alt={c.title}/><span className="garza-tag" style={{position:'absolute',top:14,left:14}}>{c.tag}</span></div><div className="garza-card-inner"><h3 style={{fontWeight:900,fontSize:23,marginBottom:6}}>{c.title}</h3><p style={{color:'#64748b',marginBottom:9}}>{c.subtitle}</p><p style={{fontSize:13,fontWeight:700,marginBottom:20}}>{c.spec}</p><a href="#contact" style={{display:'inline-block',padding:'10px 16px',border:'1px solid #c81725',borderRadius:7,color:'#a20e1b',fontWeight:800,textDecoration:'none'}}>Learn More â†’</a></div></article>)}</div>
    </section>
    <section id="services" style={{background:homes?'#e9edf3':'#14202d',color:homes?'#14263e':'white'}}>
      <div className="garza-section" style={{display:'grid',gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))',gap:35,alignItems:'center'}}>
        <div><p style={{color:accent,fontWeight:900,letterSpacing:'.14em',fontSize:12}}>{homes?'MORE THAN A HOME':'MORE THAN A CAR'}</p><h2 style={{margin:'12px 0 18px'}}>{homes?'Your home. Your land. Your future.':'Shop confidently. Drive happily.'}</h2><p style={{fontSize:17,lineHeight:1.75,opacity:.8}}>{homes?'Explore floor plans, imagine the right property, and discover what a land-home package could look like. This demo makes the process feel approachable.':'See vehicles at a glance, explore options, and make the next step easy. This demo shows how an inventory-first site could bring more buyers through the door.'}</p></div>
        <div style={{background:homes?'white':'#1d3043',padding:30,borderRadius:20,boxShadow:'0 12px 35px #0002'}}><h3 style={{fontSize:24,fontWeight:900,marginBottom:18}}>{homes?'Start with what matters':'Your next steps'}</h3>{(homes?['Choose your ideal floor plan','Explore land-home possibilities','Talk through available options']:['Explore featured vehicles','Ask about financing options','Plan a visit or test drive']).map((v,i)=><div key={v} style={{padding:'14px 0',borderBottom:'1px solid #9993',fontWeight:700}}><span style={{color:accent,marginRight:14}}>0{i+1}</span>{v}</div>)}</div>
      </div>
    </section>
    <section id="contact" style={{background:homes?'#14263e':'#090e14',color:'white',textAlign:'center',padding:'75px 25px'}}>
      <div style={{maxWidth:750,margin:'auto'}}><p style={{color:'#fda4a4',letterSpacing:'.15em',fontSize:12,fontWeight:900}}>LET'S TALK ABOUT WHAT'S NEXT</p><h2 style={{fontSize:'clamp(34px,5vw,56px)',fontWeight:900,margin:'18px 0'}}>Make your next move.</h2><p style={{color:'#cbd5e1',fontSize:18,lineHeight:1.6}}>This is a visual concept, not an operating dealership website. In a real launch, this section could connect visitors directly with the business.</p><a className="garza-btn" href="https://syfernetics.com/contact" style={{marginTop:28}}>Ask Syfernetics About This Demo â†’</a></div>
    </section>
    <footer style={{padding:'25px',background:'#060a10',color:'#9ca3af',fontSize:12,textAlign:'center'}}>Â© 2026 Syfernetics Â· Unofficial concept demonstration for {name}. Images and listings are illustrative. <Link href="/demos/garza-homes" style={{color:'#e5e7eb'}}>Homes Demo</Link> Â· <Link href="/demos/garza-auto" style={{color:'#e5e7eb'}}>Auto Demo</Link></footer>
  </div>
}
