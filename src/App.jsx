import { useState } from "react";

const YELLOW = "#F5C518";
const YELLOW_DARK = "#e0b000";

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700;800;900&family=Poppins:wght@400;500;600;700;800&display=swap');
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Nunito', sans-serif; color: #1a1a1a; background: #fff; }
  .yk-btn-primary {
    background: #F5C518; color: #1a1a1a; border: none; border-radius: 30px;
    padding: 12px 28px; font-weight: 700; font-size: 15px; cursor: pointer;
    transition: background 0.2s, transform 0.15s; font-family: 'Nunito', sans-serif;
  }
  .yk-btn-primary:hover { background: #e0b000; transform: translateY(-1px); }
  .yk-btn-outline {
    background: transparent; color: #1a1a1a; border: 2px solid #1a1a1a;
    border-radius: 30px; padding: 10px 24px; font-weight: 700; font-size: 15px;
    cursor: pointer; transition: all 0.2s; font-family: 'Nunito', sans-serif;
  }
  .yk-btn-outline:hover { background: #1a1a1a; color: #fff; }
  .section-title { font-family: 'Poppins', sans-serif; font-size: clamp(22px, 4vw, 32px); font-weight: 700; color: #1a1a1a; }
  .tag { display: inline-block; background: #F5C518; color: #1a1a1a; font-size: 12px; font-weight: 700; border-radius: 20px; padding: 3px 12px; letter-spacing: 0.5px; text-transform: uppercase; }
  .rest-card { border-radius: 18px; overflow: hidden; box-shadow: 0 4px 20px rgba(0,0,0,0.08); cursor: pointer; transition: transform 0.2s, box-shadow 0.2s; background: #fff; }
  .rest-card:hover { transform: translateY(-5px); box-shadow: 0 16px 40px rgba(0,0,0,0.14); }
  .ig-card { border-radius: 16px; overflow: hidden; cursor: pointer; position: relative; aspect-ratio: 1/1; }
  .ig-overlay { position: absolute; inset: 0; background: rgba(245,197,24,0.6); display: flex; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.25s; font-size: 36px; }
  .ig-card:hover .ig-overlay { opacity: 1; }
  @media (max-width: 768px) { .hide-mobile { display: none !important; } }
  @media (min-width: 769px) { .hide-desktop { display: none !important; } }
`;

/* ── Navbar ── */
function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <nav style={{ position:"sticky",top:0,zIndex:100,background:"#fff",borderBottom:"1px solid #f0f0f0",padding:"0 5vw" }}>
      <div style={{ maxWidth:1200,margin:"0 auto",display:"flex",alignItems:"center",justifyContent:"space-between",height:68 }}>
        <div style={{ display:"flex",alignItems:"center",gap:8,cursor:"pointer" }}>
          <span style={{ background:YELLOW,borderRadius:10,width:36,height:36,display:"flex",alignItems:"center",justifyContent:"center",fontSize:20 }}>🍳</span>
          <span style={{ fontFamily:"'Poppins',sans-serif",fontWeight:800,fontSize:20,color:"#1a1a1a" }}>
            yellow<span style={{ color:YELLOW_DARK }}>kitchen</span>
          </span>
        </div>
        <div className="hide-mobile" style={{ display:"flex",gap:32 }}>
          {["Home","Restaurants","Specialities","About"].map(l=>(
            <a key={l} href="#" style={{ textDecoration:"none",color:"#555",fontWeight:600,fontSize:15,transition:"color 0.2s" }}
              onMouseEnter={e=>e.target.style.color=YELLOW_DARK} onMouseLeave={e=>e.target.style.color="#555"}>{l}</a>
          ))}
        </div>
        <div className="hide-mobile" style={{ display:"flex",alignItems:"center",gap:12 }}>
          <button className="yk-btn-outline" style={{ padding:"8px 20px",fontSize:14 }}>Log In</button>
          <button className="yk-btn-primary" style={{ padding:"8px 20px",fontSize:14 }}>🛒 Order Now</button>
        </div>
        <button className="hide-desktop" onClick={()=>setMenuOpen(!menuOpen)}
          style={{ background:"none",border:"none",cursor:"pointer",fontSize:26,color:"#1a1a1a",padding:4 }}>
          {menuOpen?"✕":"☰"}
        </button>
      </div>
      {menuOpen&&(
        <div style={{ background:"#fff",padding:"16px 5vw 20px",borderTop:"1px solid #f0f0f0",display:"flex",flexDirection:"column",gap:16 }}>
          {["Home","Restaurants","Specialities","About"].map(l=>(
            <a key={l} href="#" style={{ textDecoration:"none",color:"#333",fontWeight:600,fontSize:16 }}>{l}</a>
          ))}
          <div style={{ display:"flex",gap:12,marginTop:4 }}>
            <button className="yk-btn-outline" style={{ flex:1 }}>Log In</button>
            <button className="yk-btn-primary" style={{ flex:1 }}>Order Now</button>
          </div>
        </div>
      )}
    </nav>
  );
}

/* ── Hero ── */
function Hero() {
  const [activeTab, setActiveTab] = useState("Delivery");
  return (
    <section style={{ background:"linear-gradient(135deg,#fffdf0 0%,#fff8d6 60%,#fff 100%)",padding:"60px 5vw 50px",overflow:"hidden" }}>
      <div style={{ maxWidth:1200,margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(300px,1fr))",gap:48,alignItems:"center" }}>
        {/* Left */}
        <div>
          <span className="tag">🚀 Fast Delivery</span>
          <h1 style={{ fontFamily:"'Poppins',sans-serif",fontSize:"clamp(34px,5.5vw,58px)",fontWeight:800,lineHeight:1.13,marginTop:16,color:"#1a1a1a" }}>
            Your Food Court<br/><span style={{ color:YELLOW_DARK }}>at Home</span>
          </h1>
          <p style={{ marginTop:16,fontSize:16,color:"#666",lineHeight:1.75,maxWidth:420 }}>
            Order from the best local restaurants with easy, on-demand delivery. Fresh food from your favourite places, right to your door.
          </p>
          <div style={{ display:"flex",gap:12,marginTop:28,flexWrap:"wrap" }}>
            {[{icon:"🛵",label:"Delivery",sub:"Free 30-min"},{icon:"🥡",label:"Takeout",sub:"Pick up yourself"}].map(({icon,label,sub})=>(
              <div key={label} onClick={()=>setActiveTab(label)} style={{ border:`2px solid ${activeTab===label?YELLOW:"#e0e0e0"}`,borderRadius:14,padding:"12px 22px",cursor:"pointer",background:activeTab===label?"#fffde7":"#fff",minWidth:140,transition:"all 0.2s" }}>
                <div style={{ fontSize:22 }}>{icon}</div>
                <div style={{ fontWeight:700,fontSize:15,marginTop:4 }}>{label}</div>
                <div style={{ fontSize:12,color:"#888" }}>{sub}</div>
              </div>
            ))}
          </div>
          <div style={{ display:"flex",gap:12,marginTop:28,flexWrap:"wrap" }}>
            <button className="yk-btn-primary" style={{ fontSize:16,padding:"14px 36px" }}>Order Now</button>
            <button className="yk-btn-outline" style={{ fontSize:16,padding:"12px 28px" }}>Explore Menu</button>
          </div>
          <div style={{ display:"flex",gap:32,marginTop:36,flexWrap:"wrap" }}>
            {[{n:"1K+",l:"Restaurants"},{n:"11",l:"Specialities"},{n:"30min",l:"Avg Delivery"}].map(({n,l})=>(
              <div key={l}>
                <div style={{ fontWeight:800,fontSize:24,color:"#1a1a1a" }}>{n}</div>
                <div style={{ fontSize:13,color:"#888" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        {/* Right - Hero image */}
        <div style={{ display:"flex",justifyContent:"center",position:"relative",padding:"20px 0" }}>
          <div style={{ width:"clamp(280px,38vw,420px)",height:"clamp(280px,38vw,420px)",borderRadius:"50%",overflow:"hidden",boxShadow:`0 24px 64px ${YELLOW}99`,border:`6px solid ${YELLOW}` }}>
            <img
              src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80"
              alt="Delicious healthy food bowl"
              style={{ width:"100%",height:"100%",objectFit:"cover" }}
              onError={e=>{ e.target.src="https://picsum.photos/seed/food1/600/600"; }}
            />
          </div>
          {/* Floating rating badge */}
          <div style={{ position:"absolute",bottom:24,right:0,background:"#fff",borderRadius:18,padding:"12px 18px",boxShadow:"0 8px 32px rgba(0,0,0,0.14)",display:"flex",alignItems:"center",gap:10 }}>
            <span style={{ fontSize:26 }}>⭐</span>
            <div>
              <div style={{ fontWeight:800,fontSize:15 }}>4.9 Rating</div>
              <div style={{ fontSize:12,color:"#888" }}>2.4k Reviews</div>
            </div>
          </div>
          {/* Floating delivery badge */}
          <div style={{ position:"absolute",top:24,left:0,background:YELLOW,borderRadius:18,padding:"10px 16px",boxShadow:"0 6px 20px rgba(0,0,0,0.12)",display:"flex",alignItems:"center",gap:8 }}>
            <span style={{ fontSize:20 }}>🛵</span>
            <div>
              <div style={{ fontWeight:800,fontSize:13 }}>Free Delivery</div>
              <div style={{ fontSize:11,color:"#555" }}>Within 3 km</div>
            </div>
          </div>
        </div>
      </div>
      {/* Feature pills */}
      <div style={{ maxWidth:1200,margin:"44px auto 0",display:"flex",gap:16,flexWrap:"wrap",justifyContent:"center" }}>
        {[{icon:"🌍",text:"Delivers in less than 30 minutes"},{icon:"⚡",text:"Immediately and fresh products"},{icon:"🌿",text:"Only fresh & natural products"}].map(({icon,text})=>(
          <div key={text} style={{ display:"flex",alignItems:"center",gap:10,background:"#fff",borderRadius:40,padding:"11px 22px",boxShadow:"0 2px 14px rgba(0,0,0,0.08)",fontSize:14,color:"#444",fontWeight:600 }}>
            <span style={{ fontSize:18 }}>{icon}</span>{text}
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Restaurants ── */
const restaurants = [
  { name:"Burger & Life", cuisine:"American · Burgers", img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=500&q=80", rating:4.8, time:"20-30 min", price:"$", tag:"Popular" },
  { name:"Il Ristorantino", cuisine:"Italian · Pizza", img:"https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=500&q=80", rating:4.7, time:"25-35 min", price:"$$", tag:"New" },
  { name:"Believe Kitchen", cuisine:"Fusion · Healthy", img:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=500&q=80", rating:4.9, time:"15-25 min", price:"$$", tag:"Top Rated" },
  { name:"The BBQ Joint", cuisine:"BBQ · Grill", img:"https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=500&q=80", rating:4.6, time:"30-40 min", price:"$$", tag:"Trending" },
];

function Restaurants() {
  return (
    <section style={{ padding:"72px 5vw",background:"#fff" }}>
      <div style={{ maxWidth:1200,margin:"0 auto" }}>
        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:36 }}>
          <div>
            <h2 className="section-title">Restaurants</h2>
            <p style={{ color:"#888",fontSize:15,marginTop:6 }}>Discover the best food near you</p>
          </div>
          <a href="#" style={{ color:YELLOW_DARK,fontWeight:700,textDecoration:"none",fontSize:14,border:`1.5px solid ${YELLOW}`,borderRadius:20,padding:"8px 20px" }}>Show all →</a>
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(250px,1fr))",gap:24 }}>
          {restaurants.map(r=>(
            <div key={r.name} className="rest-card">
              <div style={{ height:180,overflow:"hidden",position:"relative" }}>
                <img
                  src={r.img} alt={r.name}
                  style={{ width:"100%",height:"100%",objectFit:"cover",transition:"transform 0.4s" }}
                  onError={e=>{ e.target.src=`https://picsum.photos/seed/${r.name}/500/300`; }}
                  onMouseEnter={e=>e.target.style.transform="scale(1.06)"}
                  onMouseLeave={e=>e.target.style.transform="scale(1)"}
                />
                <div style={{ position:"absolute",top:12,left:12,background:YELLOW,borderRadius:20,padding:"3px 12px",fontSize:11,fontWeight:700 }}>{r.tag}</div>
                <div style={{ position:"absolute",top:12,right:12,background:"rgba(255,255,255,0.95)",borderRadius:20,padding:"4px 10px",fontSize:13,fontWeight:700,display:"flex",alignItems:"center",gap:4 }}>⭐ {r.rating}</div>
              </div>
              <div style={{ padding:"16px 18px" }}>
                <div style={{ fontWeight:800,fontSize:17 }}>{r.name}</div>
                <div style={{ color:"#888",fontSize:13,marginTop:4 }}>{r.cuisine}</div>
                <div style={{ marginTop:14,display:"flex",justifyContent:"space-between",alignItems:"center" }}>
                  <div style={{ display:"flex",gap:8,alignItems:"center" }}>
                    <span style={{ fontSize:12,color:"#666",background:"#f5f5f5",borderRadius:8,padding:"3px 8px" }}>🕐 {r.time}</span>
                    <span style={{ fontSize:12,color:"#666",background:"#f5f5f5",borderRadius:8,padding:"3px 8px" }}>{r.price}</span>
                  </div>
                  <button style={{ background:YELLOW,border:"none",borderRadius:20,padding:"7px 16px",fontSize:13,fontWeight:700,cursor:"pointer" }}>Order →</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Nearest Search ── */
function NearestSearch() {
  const [addr,setAddr] = useState("");
  return (
    <section style={{ padding:"72px 5vw",background:"linear-gradient(135deg,#1a1a1a 0%,#2a2a2a 100%)",color:"#fff" }}>
      <div style={{ maxWidth:1200,margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(280px,1fr))",gap:48,alignItems:"center" }}>
        <div>
          <h2 style={{ fontFamily:"'Poppins',sans-serif",fontSize:"clamp(26px,4vw,40px)",fontWeight:700,color:"#fff",lineHeight:1.2 }}>
            Your nearest<br/>restaurants 🗺️
          </h2>
          <p style={{ color:"#999",marginTop:14,lineHeight:1.75,fontSize:15,maxWidth:380 }}>
            Each kitchen works within a 3 km delivery area to bring food to you as close as possible.
          </p>
          <div style={{ display:"flex",gap:20,marginTop:28,flexWrap:"wrap" }}>
            {[{n:"11",l:"Restaurants"},{n:"3km",l:"Delivery zone"},{n:"Free",l:"First delivery"}].map(({n,l})=>(
              <div key={l} style={{ textAlign:"center" }}>
                <div style={{ fontFamily:"'Poppins',sans-serif",fontSize:26,fontWeight:800,color:YELLOW }}>{n}</div>
                <div style={{ fontSize:12,color:"#777" }}>{l}</div>
              </div>
            ))}
          </div>
        </div>
        <div>
          <p style={{ color:"#bbb",marginBottom:12,fontSize:14 }}>Enter your address to find restaurants nearby</p>
          <div style={{ display:"flex",gap:0,maxWidth:480 }}>
            <input value={addr} onChange={e=>setAddr(e.target.value)}
              placeholder="e.g. 25 Rue de Rivoli, Paris..."
              style={{ flex:1,padding:"15px 22px",border:"none",borderRadius:"30px 0 0 30px",fontSize:15,outline:"none",fontFamily:"'Nunito',sans-serif" }}
            />
            <button className="yk-btn-primary" style={{ borderRadius:"0 30px 30px 0",padding:"15px 26px",whiteSpace:"nowrap" }}>Find 🔍</button>
          </div>
          <p style={{ color:"#555",fontSize:13,marginTop:10 }}>Or <span style={{ color:YELLOW,cursor:"pointer",fontWeight:600 }}>enable location access</span> for automatic detection</p>
        </div>
      </div>
    </section>
  );
}

/* ── Specialities ── */
const specialities = [
  {icon:"🍕",label:"Pizza"},{icon:"🍔",label:"Burger"},{icon:"🍗",label:"Chicken"},
  {icon:"🐟",label:"Fish"},{icon:"🌮",label:"Fast Food"},{icon:"🥗",label:"Salads"},
  {icon:"🍣",label:"Sushi"},{icon:"🍜",label:"Noodles"},
];

const menuItems = {
  Pizza:[
    {name:"Margherita Classic",price:"$12.99",img:"https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?auto=format&fit=crop&w=400&q=80",rating:4.8},
    {name:"Pepperoni Supreme",price:"$15.99",img:"https://images.unsplash.com/photo-1628840042765-356cda07504e?auto=format&fit=crop&w=400&q=80",rating:4.9},
    {name:"BBQ Chicken Pizza",price:"$14.99",img:"https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80",rating:4.7},
  ],
  Burger:[
    {name:"Classic Smash Burger",price:"$11.99",img:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&q=80",rating:4.9},
    {name:"BBQ Bacon Burger",price:"$13.99",img:"https://images.unsplash.com/photo-1553979459-d2229ba7433b?auto=format&fit=crop&w=400&q=80",rating:4.7},
    {name:"Veggie Burger",price:"$10.99",img:"https://images.unsplash.com/photo-1520072959219-c595dc870360?auto=format&fit=crop&w=400&q=80",rating:4.6},
  ],
  Chicken:[
    {name:"Crispy Fried Chicken",price:"$10.99",img:"https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=400&q=80",rating:4.8},
    {name:"Grilled Chicken Bowl",price:"$12.99",img:"https://images.unsplash.com/photo-1598103442097-8b74394b95c8?auto=format&fit=crop&w=400&q=80",rating:4.7},
    {name:"Chicken Wrap",price:"$9.99",img:"https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=400&q=80",rating:4.6},
  ],
  Fish:[
    {name:"Fish & Chips",price:"$13.99",img:"https://images.unsplash.com/photo-1579208575657-c595a05383b7?auto=format&fit=crop&w=400&q=80",rating:4.7},
    {name:"Grilled Salmon",price:"$18.99",img:"https://images.unsplash.com/photo-1467003909585-2f8a72700288?auto=format&fit=crop&w=400&q=80",rating:4.9},
    {name:"Tuna Poke Bowl",price:"$15.99",img:"https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80",rating:4.8},
  ],
  "Fast Food":[
    {name:"Classic Hot Dog",price:"$7.99",img:"https://images.unsplash.com/photo-1612392062631-94cc9aae0e48?auto=format&fit=crop&w=400&q=80",rating:4.5},
    {name:"Loaded Fries",price:"$6.99",img:"https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=400&q=80",rating:4.6},
    {name:"Chicken Nuggets",price:"$8.99",img:"https://images.unsplash.com/photo-1562802378-063ec186a863?auto=format&fit=crop&w=400&q=80",rating:4.7},
  ],
  Salads:[
    {name:"Caesar Salad",price:"$9.99",img:"https://images.unsplash.com/photo-1546793665-c74683f339c1?auto=format&fit=crop&w=400&q=80",rating:4.6},
    {name:"Greek Salad",price:"$8.99",img:"https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=400&q=80",rating:4.7},
    {name:"Quinoa Bowl",price:"$12.99",img:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80",rating:4.8},
  ],
  Sushi:[
    {name:"Salmon Roll (8pc)",price:"$14.99",img:"https://images.unsplash.com/photo-1617196034738-26c5f7c977ce?auto=format&fit=crop&w=400&q=80",rating:4.9},
    {name:"Dragon Roll",price:"$16.99",img:"https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=400&q=80",rating:4.8},
    {name:"Sashimi Platter",price:"$22.99",img:"https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?auto=format&fit=crop&w=400&q=80",rating:4.9},
  ],
  Noodles:[
    {name:"Ramen Bowl",price:"$13.99",img:"https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=400&q=80",rating:4.8},
    {name:"Pad Thai",price:"$11.99",img:"https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=400&q=80",rating:4.7},
    {name:"Pho Noodle Soup",price:"$12.99",img:"https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?auto=format&fit=crop&w=400&q=80",rating:4.8},
  ],
};

function Specialities() {
  const [active,setActive] = useState("Pizza");
  const items = menuItems[active]||[];
  return (
    <section style={{ padding:"72px 5vw",background:"#fafafa" }}>
      <div style={{ maxWidth:1200,margin:"0 auto" }}>
        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:32 }}>
          <div>
            <h2 className="section-title">Specialities</h2>
            <p style={{ color:"#888",fontSize:15,marginTop:6 }}>Explore dishes by category</p>
          </div>
          <a href="#" style={{ color:YELLOW_DARK,fontWeight:700,textDecoration:"none",fontSize:14,border:`1.5px solid ${YELLOW}`,borderRadius:20,padding:"8px 20px" }}>Show all →</a>
        </div>
        {/* Category pills */}
        <div style={{ display:"flex",gap:10,flexWrap:"wrap",marginBottom:36 }}>
          {specialities.map(({icon,label})=>(
            <button key={label} onClick={()=>setActive(label)} style={{
              display:"flex",alignItems:"center",gap:8,padding:"10px 20px",borderRadius:40,cursor:"pointer",
              border:`2px solid ${active===label?YELLOW:"#e8e8e8"}`,
              background:active===label?YELLOW:"#fff",
              transition:"all 0.2s",fontFamily:"'Nunito',sans-serif",fontWeight:700,fontSize:14,
              color:active===label?"#1a1a1a":"#666",
            }}>
              <span style={{ fontSize:18 }}>{icon}</span>{label}
            </button>
          ))}
        </div>
        {/* Menu items grid */}
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(240px,1fr))",gap:24 }}>
          {items.map(item=>(
            <div key={item.name} style={{ background:"#fff",borderRadius:18,overflow:"hidden",boxShadow:"0 2px 16px rgba(0,0,0,0.07)",cursor:"pointer",transition:"transform 0.2s,box-shadow 0.2s" }}
              onMouseEnter={e=>{e.currentTarget.style.transform="translateY(-4px)";e.currentTarget.style.boxShadow="0 12px 32px rgba(0,0,0,0.12)";}}
              onMouseLeave={e=>{e.currentTarget.style.transform="translateY(0)";e.currentTarget.style.boxShadow="0 2px 16px rgba(0,0,0,0.07)";}}>
              <div style={{ height:160,overflow:"hidden" }}>
                <img src={item.img} alt={item.name} style={{ width:"100%",height:"100%",objectFit:"cover",transition:"transform 0.4s" }}
                  onError={e=>{e.target.src=`https://picsum.photos/seed/${item.name}/400/300`;}}
                  onMouseEnter={e=>e.target.style.transform="scale(1.08)"}
                  onMouseLeave={e=>e.target.style.transform="scale(1)"}
                />
              </div>
              <div style={{ padding:"14px 16px",display:"flex",justifyContent:"space-between",alignItems:"center" }}>
                <div>
                  <div style={{ fontWeight:700,fontSize:15 }}>{item.name}</div>
                  <div style={{ fontSize:13,color:"#888",marginTop:3 }}>⭐ {item.rating}</div>
                </div>
                <div style={{ textAlign:"right" }}>
                  <div style={{ fontWeight:800,fontSize:16,color:YELLOW_DARK }}>{item.price}</div>
                  <button style={{ marginTop:6,background:YELLOW,border:"none",borderRadius:20,padding:"5px 14px",fontSize:12,fontWeight:700,cursor:"pointer" }}>+ Add</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Stats ── */
function Stats() {
  return (
    <section style={{ padding:"56px 5vw",background:YELLOW }}>
      <div style={{ maxWidth:1200,margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:24,textAlign:"center" }}>
        {[{n:"1",l:"Kitchen",icon:"🍳"},{n:"11",l:"Specialities",icon:"🌟"},{n:"11",l:"Restaurants",icon:"🏪"},{n:"1",l:"Transport cost",icon:"🛵"}].map(({n,l,icon})=>(
          <div key={l}>
            <div style={{ fontSize:38 }}>{icon}</div>
            <div style={{ fontFamily:"'Poppins',sans-serif",fontSize:"clamp(36px,5vw,54px)",fontWeight:800,color:"#1a1a1a",lineHeight:1 }}>{n}</div>
            <div style={{ fontSize:14,fontWeight:600,color:"#333",marginTop:4 }}>{l}</div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ── Map Section ── */
function MapSection() {
  return (
    <section style={{ padding:"72px 5vw",background:"#fff" }}>
      <div style={{ maxWidth:1200,margin:"0 auto" }}>
        <div style={{ textAlign:"center",marginBottom:36 }}>
          <h2 className="section-title">Find Us on the Map</h2>
          <p style={{ color:"#888",fontSize:15,marginTop:8 }}>11 restaurants ready to deliver to your location</p>
        </div>
        <div style={{ borderRadius:24,overflow:"hidden",position:"relative",height:"clamp(280px,40vw,400px)",boxShadow:"0 8px 40px rgba(0,0,0,0.12)" }}>
          <svg width="100%" height="100%" viewBox="0 0 1200 400" preserveAspectRatio="xMidYMid slice">
            <rect width="1200" height="400" fill="#e8e6dc"/>
            {[80,160,240,320,400,480,560,640,720,800,880,960,1040,1120].map(x=>(
              <line key={x} x1={x} y1="0" x2={x} y2="400" stroke="#d4d2c8" strokeWidth="1.5"/>
            ))}
            {[70,140,210,280,350].map(y=>(
              <line key={y} x1="0" y1={y} x2="1200" y2={y} stroke="#d4d2c8" strokeWidth="1.5"/>
            ))}
            <rect x="80" y="100" width="120" height="60" rx="4" fill="#e0ddd0"/>
            <rect x="240" y="80" width="80" height="80" rx="4" fill="#e0ddd0"/>
            <rect x="360" y="120" width="160" height="50" rx="4" fill="#e0ddd0"/>
            <rect x="700" y="90" width="100" height="70" rx="4" fill="#e0ddd0"/>
            <rect x="860" y="110" width="140" height="60" rx="4" fill="#e0ddd0"/>
            <rect x="980" y="80" width="90" height="90" rx="4" fill="#e0ddd0"/>
            <path d="M0,200 Q200,180 400,210 T800,195 T1200,205" stroke="#c8c5b5" strokeWidth="8" fill="none"/>
            <path d="M600,0 Q580,120 612,200 T592,400" stroke="#c8c5b5" strokeWidth="8" fill="none"/>
            <path d="M0,300 Q300,280 600,300 T1200,290" stroke="#c8c5b5" strokeWidth="5" fill="none"/>
            <ellipse cx="600" cy="200" rx="240" ry="140" fill={YELLOW} opacity="0.3"/>
            {[[555,160],[635,210],[590,115],[658,170],[518,205],[600,240],[570,185]].map(([cx,cy],i)=>(
              <g key={i}>
                <circle cx={cx} cy={cy} r="18" fill={YELLOW} stroke="#fff" strokeWidth="3"/>
                <text x={cx} y={cy+6} textAnchor="middle" fontSize="14">🍴</text>
              </g>
            ))}
          </svg>
          <div style={{ position:"absolute",bottom:20,left:24,background:"#fff",borderRadius:16,padding:"14px 22px",boxShadow:"0 4px 24px rgba(0,0,0,0.14)" }}>
            <div style={{ fontWeight:800,fontSize:16 }}>📍 11 Restaurants Near You</div>
            <div style={{ fontSize:13,color:"#888",marginTop:3 }}>Within 3 km radius · Free delivery</div>
          </div>
          <div style={{ position:"absolute",top:20,right:20,display:"flex",flexDirection:"column",gap:8 }}>
            {["+","−","⊕"].map(c=>(
              <button key={c} style={{ width:36,height:36,background:"#fff",border:"1px solid #ddd",borderRadius:8,fontSize:16,cursor:"pointer",fontWeight:700,display:"flex",alignItems:"center",justifyContent:"center" }}>{c}</button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── Instagram ── */
const igPhotos = [
  {src:"https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=400&q=80",likes:"2.4k"},
  {src:"https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=400&q=80",likes:"1.8k"},
  {src:"https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=400&q=80",likes:"3.1k"},
  {src:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80",likes:"2.7k"},
  {src:"https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80",likes:"1.5k"},
  {src:"https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=400&q=80",likes:"2.2k"},
];

function Instagram() {
  return (
    <section style={{ padding:"0 5vw 72px",background:"#fff" }}>
      <div style={{ maxWidth:1200,margin:"0 auto" }}>
        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-end",marginBottom:32,flexWrap:"wrap",gap:12 }}>
          <div>
            <h2 className="section-title">#YellowKitchens <span style={{ color:YELLOW_DARK }}>on Instagram</span></h2>
            <p style={{ color:"#888",marginTop:6,fontSize:15 }}>Share your meal and tag us <strong style={{ color:"#1a1a1a" }}>@yellowkitchen</strong></p>
          </div>
          <a href="#" style={{ color:YELLOW_DARK,fontWeight:700,textDecoration:"none",fontSize:14,border:`1.5px solid ${YELLOW}`,borderRadius:20,padding:"8px 20px",whiteSpace:"nowrap" }}>Follow us →</a>
        </div>
        <div style={{ display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(180px,1fr))",gap:14 }}>
          {igPhotos.map(({src,likes},i)=>(
            <div key={i} className="ig-card">
              <img src={src} alt="Food" style={{ width:"100%",height:"100%",objectFit:"cover",display:"block" }}
                onError={e=>{e.target.src=`https://picsum.photos/seed/ig${i}/400/400`;}}
              />
              <div className="ig-overlay">
                <div style={{ textAlign:"center" }}>
                  <div style={{ fontSize:32 }}>❤️</div>
                  <div style={{ color:"#fff",fontWeight:700,fontSize:15,marginTop:4 }}>{likes}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Footer ── */
function Footer() {
  const cols = [
    {title:"About us",links:["Cookies","Franchise","Business","Restaurant Signup","Investors"]},
    {title:"Get help",links:["Find FAQs","Restaurants","Specialities","Sign up to deliver","English"]},
    {title:"Contact us",links:["YellowKitchen HQ","25 Avenue Arts Hypolique 7061 Paris","0800 111 128","contact@yellowkitchen.com"]},
  ];
  return (
    <footer style={{ background:"#1a1a1a",color:"#fff",padding:"60px 5vw 32px" }}>
      <div style={{ maxWidth:1200,margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:40 }}>
        <div>
          <div style={{ display:"flex",alignItems:"center",gap:8,marginBottom:16 }}>
            <span style={{ background:YELLOW,borderRadius:10,width:38,height:38,display:"flex",alignItems:"center",justifyContent:"center",fontSize:22 }}>🍳</span>
            <span style={{ fontFamily:"'Poppins',sans-serif",fontWeight:800,fontSize:22 }}>yellow<span style={{ color:YELLOW }}>kitchen</span></span>
          </div>
          <p style={{ color:"#777",fontSize:14,lineHeight:1.75,maxWidth:220 }}>
            Fresh food delivered fast. From the best restaurants straight to your door.
          </p>
          <div style={{ display:"flex",gap:10,marginTop:22,flexWrap:"wrap" }}>
            {["App Store","Google Play"].map(s=>(
              <div key={s} style={{ background:"#2a2a2a",borderRadius:10,padding:"9px 16px",fontSize:12,fontWeight:600,color:"#ccc",cursor:"pointer",border:"1px solid #383838",display:"flex",alignItems:"center",gap:6 }}>
                📱 {s}
              </div>
            ))}
          </div>
          <div style={{ display:"flex",gap:12,marginTop:20 }}>
            {[{s:"𝕏",label:"Twitter"},{s:"f",label:"Facebook"},{s:"in",label:"LinkedIn"}].map(({s,label})=>(
              <span key={s} title={label} style={{ width:36,height:36,background:"#2a2a2a",borderRadius:10,display:"flex",alignItems:"center",justifyContent:"center",fontSize:14,cursor:"pointer",color:"#aaa",border:"1px solid #383838",transition:"background 0.2s" }}
                onMouseEnter={e=>e.currentTarget.style.background=YELLOW}
                onMouseLeave={e=>e.currentTarget.style.background="#2a2a2a"}>{s}</span>
            ))}
          </div>
        </div>
        {cols.map(({title,links})=>(
          <div key={title}>
            <h4 style={{ fontWeight:700,fontSize:15,marginBottom:18,color:"#fff" }}>{title}</h4>
            {links.map(l=>(
              <a key={l} href="#" style={{ display:"block",color:"#777",textDecoration:"none",fontSize:14,marginBottom:11,transition:"color 0.2s",lineHeight:1.5 }}
                onMouseEnter={e=>e.target.style.color=YELLOW}
                onMouseLeave={e=>e.target.style.color="#777"}>{l}</a>
            ))}
          </div>
        ))}
      </div>
      <div style={{ maxWidth:1200,margin:"44px auto 0",borderTop:"1px solid #2a2a2a",paddingTop:24,display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:12 }}>
        <span style={{ color:"#555",fontSize:13 }}>© 2025 YellowKitchen. All rights reserved.</span>
        <div style={{ display:"flex",gap:24 }}>
          {["Privacy Policy","Terms of Use"].map(t=>(
            <a key={t} href="#" style={{ color:"#555",fontSize:13,textDecoration:"none",transition:"color 0.2s" }}
              onMouseEnter={e=>e.target.style.color=YELLOW} onMouseLeave={e=>e.target.style.color="#555"}>{t}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <style>{styles}</style>
      <Navbar />
      <Hero />
      <Restaurants />
      <NearestSearch />
      <Specialities />
      <Stats />
      <MapSection />
      <Instagram />
      <Footer />
    </>
  );
}
