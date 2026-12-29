import { createElement, useEffect, useState } from 'react'
import {ArrowUpRight,ArrowLeft,Mail,Paintbrush,Compass,Waves,GraduationCap} from 'lucide-react'
import About from './components/About'
import Experience from './components/Experience'
import './App.css'
import './css/Typography.css'
import News from './components/News'
import Projects from './components/Projects'
import { EducationSection, AwardsSection } from './components/AcademicBackground'
import LanguageProvider from './i18n/LanguageContext'
import { useLanguage } from './i18n/useLanguage'

const gu = file => import.meta.env.BASE_URL + 'gu/' + file
const hobbies = [
  [Paintbrush,'画画、唱歌，也爱动手做东西。钩织一朵花、做个捏捏、折一张纸，或是等一盘点心出炉，我喜欢看想法慢慢有了形状。','I draw, sing and make things by hand. Whether I’m crocheting, making squishies, folding paper or baking, I love seeing an idea take shape.'],
  [Waves,'游泳时，跟着呼吸找节奏。攀岩时，琢磨下一步往哪里落脚。两种运动都让我专注在当下。','In the pool I find a rhythm in my breathing. On the climbing wall I work out where to put my foot next. Both bring me back to the present.'],
  [Compass,'喜欢旅行，也喜欢在熟悉的城市里走一条没走过的路。对我来说，探索可以从下一个街角开始。','I love travelling and taking unfamiliar streets in familiar cities. A little exploration can start just around the corner.']
]

// Each animation has a still fallback for reduced motion.
function Clip({ name, still }) {
  return <picture className={'clip '+name} aria-hidden="true">
    <source media="(prefers-reduced-motion: reduce)" srcSet={gu(still)}/>
    <img src={gu(name+'.webp')} alt=""/>
  </picture>
}

const stickers = { about: 4, news: 4, experience: 5, projects: 2, awards: 3, campus: 1, education: 0 }

function Tile({id, label, title, children}) {
  return <a href={'#'+id} className={'tile '+id}>
    <span className="kicker">{label}</span><ArrowUpRight className="jump" aria-hidden="true"/>
    <strong>{title}</strong>{children}
  </a>
}

function Portfolio(){
  const {t,lang,toggle}=useLanguage()
  const zh=lang==='zh'
  const [page,setPage]=useState(location.hash.slice(1))
  useEffect(()=>{
    function navigate(){
      setPage(location.hash.slice(1))
      window.scrollTo(0,0)
    }
    window.addEventListener('hashchange',navigate)
    return ()=>window.removeEventListener('hashchange',navigate)
  },[])
  const pages={
    about:<><About/><News/></>,news:<News/>,education:<EducationSection/>,
    projects:<Projects/>,experience:<Experience/>,campus:<Experience campus/>,awards:<AwardsSection/>,
    interests:<section className="hobbies"><h2>{zh?'兴趣爱好':'Off hours'}</h2>
      {hobbies.map(([Icon,cn,en])=><p key={cn}>{createElement(Icon)}{zh?cn:en}</p>)}
      <span className="dance" aria-hidden="true" style={{backgroundImage:"url("+gu("jump.webp")+")"}}/></section>
  }
  const active=Object.hasOwn(pages,page)
  return <div className={active ? "folio" : "folio overview"}>
    <header className={active ? "topline pinned" : "topline"}>
      {active ? <a className="return" href="#home"><ArrowLeft size={18}/>{zh?'返回首页':'Overview'}</a> : <a href="#home"><img src={gu('icon.png')} alt=""/>Yiwen Wang</a>}
      <div><button onClick={toggle}>{zh?'EN':'中文'}</button>
      <a className="mail" href={t.hero.socialLinks[0].url}><Mail size={16}/>{zh?'联系我':'Email me'}</a></div>
    </header>
    {active?<main className="reader" key={page}>
      {page in stickers && <span className="detail-sticker" aria-hidden="true" style={{
        backgroundImage:'url('+gu('details.webp')+')',
        backgroundPosition:(stickers[page]%3)*50+'% '+Math.floor(stickers[page]/3)*100+'%'
      }}/>}
      {pages[page]}
    </main>:<main className="board">
      <Tile id="about" label="01 / ABOUT ME" title={t.hero.name}>
        <span className="sub">{zh?'软件工程 · AI 教育应用 · 产品运营':'Software engineering · AI in education · Product operations'}</span>
        <span className="small">{zh?'关于我与近况':'Bio & updates'} ↗</span>
        <Clip name="ac" still="2.webp"/>
        <img className="portrait" src={t.hero.photo} alt=""/>
      </Tile>
      <Tile id="experience" label="02 / WORK" title={t.workTitle}>
        <Clip name="ju" still="3.webp"/>
        {t.experience.slice(0,2).map(x=><span className="workline" key={x.organization}><b>{x.organization}</b><span>{x.role.split(' · ').pop()}</span></span>)}
      </Tile>
      <Tile id="projects" label="03 / PROJECTS" title={zh?'项目经历':'Projects'}>
        <span className="sub">{zh?'7 个项目 · 从智能硬件到数字非遗':'7 projects · Hardware to digital heritage'}</span>
        <span className="prints">{[2,1,0].map(i=><img key={i} alt="" src={t.projects[i].image}/>)}</span>
      </Tile>
      <Tile id="campus" label="04 / CAMPUS" title={t.campusTitle}>
        <span className="sub">{zh?'团委宣传部 · 合唱团 · 滴滴校园大使':'Publicity · Choir · DiDi'}</span>
        <Clip name="st" still="0.webp"/>
      </Tile>
      <Tile id="awards" label="05 / HONORS" title={zh?'获奖经历':'Honors'}>
        <span className="sub">{zh?'15+荣誉奖项':'15+ honors'}</span>
        <img src={gu('1.webp')} alt=""/>
      </Tile>
      <Tile id="interests" label="06 / OFF HOURS" title={zh?'兴趣爱好':'Off hours'}>
        <span className="sub"><span className="compact-summary">{zh?'画画、唱歌、手工、游泳、攀岩和旅行。':'Art, music, crafts, swimming, climbing and travel.'}</span><span className="full-summary">{zh?'画画、唱歌、做手工。也在水里、岩壁上和陌生的街道上找灵感。':'Drawing, singing, making things. Finding inspiration in pools, on climbing walls and down new streets.'}</span></span>
        <img src={gu('3.webp')} alt=""/>
      </Tile>
      <Tile id="education" label="07 / EDUCATION" title={t.ui.titles.education}>
        <span className="schools"><GraduationCap size={19}/>{zh?'中央民族大学 → 浙江大学（拟录取）':'Minzu University → Zhejiang University (provisional)'}</span>
        <img src={gu('0.webp')} alt=""/>
      </Tile>
    </main>}
    <footer className="sign">© {new Date().getFullYear()} Yiwen Wang <a href={t.hero.socialLinks[0].url}>{t.hero.socialLinks[0].url.slice(7)}</a></footer>
  </div>
}
export default function App(){return <LanguageProvider><Portfolio/></LanguageProvider>}
