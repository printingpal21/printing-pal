export default function Home(){
  return (
    <div className="grid" style={{gap:'2rem'}}>
      <section className="card" style={{display:'grid', gridTemplateColumns:'1.2fr .8fr', gap:'1rem'}}>
        <div>
          <h1 style={{margin:'0 0 .5rem 0', fontSize:'2rem', fontWeight:900}}>Printing Pal</h1>
          <p style={{marginTop:0, color:'#5a4a3f'}}>Your friendly sticker & printing shop — fast, clean, and affordable.</p>
          <a href="#" className="btn">Message to Order</a>
        </div>
        <img src="https://res.cloudinary.com/demo/image/upload/w_900/sample.jpg" alt="Hero" style={{borderRadius:14}}/>
      </section>

      <section className="card">
        <h2 style={{margin:'0 0 .5rem 0'}}>Bestseller Products</h2>
        <p style={{marginTop:0, color:'#5a4a3f'}}>We’ll populate this from Admin soon. For now, this is a placeholder section.</p>
      </section>

      <section className="card">
        <h3>What customers say</h3>
        <div className="grid" style={{gridTemplateColumns:'repeat(3,1fr)', gap:'1rem'}}>
          {[
            {name:'Mia', rating:'★★★★★', comment:'Super crisp prints and fast turnaround!'},
            {name:'Ken', rating:'★★★★☆', comment:'Great quality stickers. Will order again.'},
            {name:'Aria', rating:'★★★★★', comment:'Smooth ordering, responsive on chat.'},
          ].map((r,i)=>(
            <div key={i} className="card">
              <div style={{fontWeight:800}}>{r.name}</div>
              <div style={{color:'var(--star)'}}>{r.rating}</div>
              <div style={{opacity:.9}}>{r.comment}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
