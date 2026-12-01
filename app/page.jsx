import SpaceCarousel from './space-carousel'

export default function HomePage() {
  return (
    <>
      <header className="wrap nav">
        <a className="brand" href="#top">
          <span className="brand-mark">🐾</span>毛球澡堂</a>
        <nav className="links">
          <a href="#services">洗护项目</a>
          <a href="#about">关于我们</a>
          <a href="#reviews">毛家长说</a>
          <a href="#location">来店路线</a>
        </nav>
        <a className="nav-cta" href="#booking">预约洗护 ↗</a>
      </header>
      <main id="top">
        <div className="wrap hero">
          <div>
            <span className="eyebrow">
              <i>
              </i>城市里的宠物友好洗护空间</span>
            <h1>洗个香香澡，<br />
              <em>做快乐毛孩子</em>
            </h1>
            <p>从温柔梳毛到蓬松吹干，每一步都慢慢来。让洗澡不再是小小冒险，而是毛孩子期待的舒服时光。</p>
            <div className="hero-actions">
              <a className="button" href="#booking">给它预约一场 →</a>
              <a className="text-link" href="#services">看看洗护项目</a>
            </div>
            <div className="hero-note">
              <div className="faces">
                <span>🐶</span>
                <span>🐱</span>
                <span>🐕</span>
              </div>
              <div>
                <strong>1,200+</strong> 位毛家长的安心选择<br />附近毛孩子都爱来</div>
            </div>
          </div>
          <div className="visual">
            <img src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1200&q=85" alt="正在享受洗护的狗狗" />
            <div className="photo-tag">
              <strong>温柔洗护 · 全程安心</strong>每一只毛孩子，都值得被认真对待</div>
            <div className="stamp">温柔对待<br />每一份<br />毛茸茸 ✦</div>
          </div>
        </div>
        <div className="wrap trust">
          <span>
            <b>✳</b> 一宠一浴缸，认真消毒</span>
          <span>
            <b>♡</b> 低敏温和洗护用品</span>
          <span>
            <b>☼</b> 全程透明，可陪伴</span>
          <span>
            <b>✓</b> 经验美容师细心照料</span>
        </div>
        <section className="wrap spaces" id="spaces">
          <div className="section-head">
            <div>
              <span className="kicker">OUR SPACE</span>
              <h2>在舒服的空间里，安心洗护</h2>
            </div>
            <p>从迎接到洗护造型，每个区域都为毛孩子细心准备。</p>
          </div>
          <SpaceCarousel />
        </section>
        <section className="wrap" id="services">
          <div className="section-head">
            <div>
              <span className="kicker">GENTLE GROOMING</span>
              <h2>挑一份舒服的洗护</h2>
            </div>
            <p>按体型与毛发状况，为毛孩子安排合适的护理。</p>
          </div>
          <div className="services">
            <article className="service">
              <div className="service-icon">🫧</div>
              <h3>清爽基础洗</h3>
              <p>温和沐浴、细致吹干、耳朵清洁与基础梳毛。</p>
              <div className="price">
                <span>小型犬 / 猫咪起</span>
                <strong>¥88 <small>起</small>
                </strong>
              </div>
            </article>
            <article className="service">
              <div className="service-icon">✂️</div>
              <h3>蓬松造型洗</h3>
              <p>基础洗护加修剪造型，让毛发清爽蓬松更精神。</p>
              <div className="price">
                <span>小型犬起</span>
                <strong>¥168 <small>起</small>
                </strong>
              </div>
            </article>
            <article className="service">
              <div className="service-icon">🌿</div>
              <h3>舒缓 SPA 护理</h3>
              <p>植物精华浴与舒缓按摩，呵护敏感肌与干燥毛发。</p>
              <div className="price">
                <span>小型犬 / 猫咪起</span>
                <strong>¥198 <small>起</small>
                </strong>
              </div>
            </article>
          </div>
        </section>
        <section className="wrap" id="about">
          <div className="feature">
            <div>
              <span className="kicker">A LITTLE MORE CARE</span>
              <h2>因为喜欢，所以<br />多照顾一点点。</h2>
              <p>我们相信，洗护不只是把毛洗干净。听懂它的小情绪，给它熟悉的节奏，让每次到店都安心一点。</p>
              <div className="checks">
                <span>
                  <b>✓</b>不催促，不凶凶</span>
                <span>
                  <b>✓</b>用品成分透明</span>
                <span>
                  <b>✓</b>过程随时可看</span>
                <span>
                  <b>✓</b>结束后温柔反馈</span>
              </div>
            </div>
            <div className="feature-pic">
              <img src="https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=1000&q=85" alt="两只快乐的狗狗在草地上" />
            </div>
          </div>
        </section>
        <section className="wrap" id="reviews">
          <div className="section-head">
            <div>
              <span className="kicker">HAPPY TAILS</span>
              <h2>毛家长的真实反馈</h2>
            </div>
            <p>每一次摇尾巴，都是我们继续认真做下去的理由。</p>
          </div>
          <div className="reviews">
            <article className="review">
              <div className="stars">★★★★★</div>
              <p>我家胆小狗第一次洗澡居然没有发抖，美容师一直轻声安抚，洗完香香的还拍了小视频！</p>
              <div className="reviewer">
                <span>🐕</span>
                <div>豆包妈妈<small>比熊 · 每月来洗澡</small>
                </div>
              </div>
            </article>
            <article className="review">
              <div className="stars">★★★★★</div>
              <p>环境干净没有异味，用品也会主动说明。猫咪洗完毛特别蓬松，回家还主动蹭我。</p>
              <div className="reviewer">
                <span>🐈</span>
                <div>麻薯爸爸<small>英短 · 首次体验</small>
                </div>
              </div>
            </article>
            <article className="review">
              <div className="stars">★★★★★</div>
              <p>剪的造型超可爱，工作人员也很耐心，还根据我家狗狗的皮肤情况调整了洗护产品。</p>
              <div className="reviewer">
                <span>🐩</span>
                <div>奶盖妈妈<small>贵宾 · 回头客</small>
                </div>
              </div>
            </article>
          </div>
        </section>
        <section className="wrap" id="location">
          <div className="location">
            <div className="location-copy">
              <span className="kicker">COME SAY HI</span>
              <h2>来店里玩吧 ♡</h2>
              <p>带上毛孩子，来一场香香软软的洗护时光。地图上找到我们，期待见到你们！</p>
              <div className="address-card">
                <b>📍 毛球澡堂</b>上海市宜川路街道陕西北路1620号</div>
            </div>
            <div className="map-card" role="img" aria-label="毛球澡堂位置示意地图，上海市宜川路街道陕西北路1620号">
              <svg viewBox="0 0 700 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <rect width="700" height="400" fill="#eaf0df"/>
                <path d="M-30 95 C120 80 160 128 270 110 S470 58 740 84" fill="none" stroke="#fffdf8" strokeWidth="29"/>
                <path d="M-20 290 C130 260 245 320 370 285 S560 230 730 260" fill="none" stroke="#fffdf8" strokeWidth="26"/>
                <path d="M170 -25 C190 80 150 162 205 430" fill="none" stroke="#fffdf8" strokeWidth="22"/>
                <path d="M510 -20 C470 95 530 205 490 430" fill="none" stroke="#fffdf8" strokeWidth="25"/>
                <path d="M-20 95 C120 80 160 128 270 110 S470 58 740 84 M-20 290 C130 260 245 320 370 285 S560 230 730 260 M170 -25 C190 80 150 162 205 430 M510 -20 C470 95 530 205 490 430" fill="none" stroke="#d7e4c8" strokeWidth="2" strokeDasharray="4 7"/>
                <g fill="#d8e7ce">
                  <circle cx="90" cy="190" r="27"/>
                  <circle cx="625" cy="150" r="35"/>
                  <circle cx="320" cy="365" r="25"/>
                  <circle cx="330" cy="40" r="22"/>
                </g>
                <g fill="#91ad86" fontFamily="sans-serif" fontSize="13">
                  <text x="57" y="237">宜川公园</text>
                  <text x="558" y="202">社区绿地</text>
                  <text x="246" y="183">陕西北路</text>
                </g>
              </svg>
              <div className="map-label">🌿 宜川街区 · 毛孩子友好路线</div>
              <div className="map-pin">📍</div>
              <div className="map-pin-label">🐾 毛球澡堂</div>
              <a className="map-cta" target="_blank" rel="noopener" href="https://uri.amap.com/search?keyword=%E4%B8%8A%E6%B5%B7%E5%B8%82%E5%AE%9C%E5%B7%9D%E8%B7%AF%E8%A1%97%E9%81%93%E9%99%95%E8%A5%BF%E5%8C%97%E8%B7%AF1620%E5%8F%B7&amp;city=%E4%B8%8A%E6%B5%B7">打开地图导航 ↗</a>
            </div>
          </div>
        </section>
        <section className="wrap" id="booking">
          <div className="booking">
            <div>
              <h2>给毛孩子安排一次舒服洗护？</h2>
              <p>提前预约，到店不用等。我们在这里等你们来玩 ♡</p>
            </div>
            <a className="button" href="tel:13800000000">☎　电话预约：138 0000 0000</a>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <div>
          <div className="footer-brand">🐾 毛球澡堂</div>
          <div>让每一场洗澡，都变成温柔的事。</div>
        </div>
        <div>营业时间：每日 10:00–20:00　·　地址：上海市宜川路街道陕西北路1620号</div>
        <div>© 2025 毛球澡堂</div>
      </footer>
    </>
  )
}
