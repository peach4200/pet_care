import Image from "next/image";
import type { ReactNode } from "react";

const services = [
  {
    title: "基础香波洗护",
    text: "包含梳毛、清洁、吹干、耳眼清洁、脚底毛和指甲基础护理。",
    price: "68",
    tone: "bg-mint",
    icon: (
      <>
        <path d="M4 14c0-4.4 3.6-8 8-8s8 3.6 8 8" />
        <path d="M7 14v4a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2v-4" />
        <path d="M9 10h.01M15 10h.01M10 14c.8.7 3.2.7 4 0" />
      </>
    ),
  },
  {
    title: "造型修剪",
    text: "适合泰迪、比熊、博美等犬种，依据脸型、毛质和生活习惯设计造型。",
    price: "168",
    tone: "bg-[#ffe4d9]",
    icon: (
      <>
        <path d="M4 21c5-3.8 9-8.4 12-14" />
        <path d="M14 4l6 6" />
        <path d="M7 17l-4 4" />
        <path d="M12 9l3 3" />
      </>
    ),
  },
  {
    title: "皮毛深层护理",
    text: "针对换毛、打结、干燥、敏感皮肤，搭配低刺激护理液和分层吹护。",
    price: "128",
    tone: "bg-[#e5eef9]",
    icon: (
      <>
        <path d="M12 3c3 3 6 6.4 6 10a6 6 0 0 1-12 0c0-3.6 3-7 6-10Z" />
        <path d="M9.5 14.5c1.5 1.4 3.5 1.4 5 0" />
      </>
    ),
  },
];

const environments = [
  {
    label: "Reception",
    title: "接待等候区",
    text: "温润木质、浅色软装和宠物用品陈列，进店先放松，再确认护理需求。",
    src: "/assets/environment-reception.png",
    alt: "高端宠物洗护店接待等候区",
  },
  {
    label: "Bathing Suite",
    title: "透明洗护区",
    text: "玻璃隔断与防滑清洁台面，洗护流程可视化，分区消毒更清楚。",
    src: "/assets/environment-bathing.png",
    alt: "高端宠物洗护店透明洗护区",
  },
  {
    label: "Styling Studio",
    title: "造型护理区",
    text: "低噪吹护、专业工具和舒缓灯光，适合修剪、梳理和皮毛护理。",
    src: "/assets/environment-styling.png",
    alt: "高端宠物洗护店造型护理区",
  },
];

const steps = [
  ["健康确认", "检查皮肤、耳道、毛结和情绪状态，确认当天适合洗护。"],
  ["分区清洁", "根据毛质选择香波，重点处理脚垫、腹部、尾部等易脏部位。"],
  ["低噪吹护", "分阶段吹干，怕风宠物可使用安抚箱和手持低风速护理。"],
  ["交付记录", "完成毛发状态、护理建议和下次洗护周期说明。"],
];

const reviews = [
  ["周先生", "柯基「年糕」主人", "我家柯基以前洗澡特别抗拒，这里会先安抚再洗，吹干也很耐心，回家香香软软的。"],
  ["陈女士", "英短「栗子」主人", "猫咪胆子小，店员没有强行操作，全程给我发状态照片，耳朵和脚垫都清理得很细。"],
  ["王女士", "比熊「豆包」主人", "价格提前说清楚，毛结处理也会解释原因。造型剪完很自然，不像流水线。"],
];

function LineIcon({ children }: { children: ReactNode }) {
  return (
    <svg
      className="h-5 w-5 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round]"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export default function Home() {
  return (
    <>
      <header className="sticky top-0 z-10 border-b border-line/80 bg-paper/90 backdrop-blur">
        <nav className="container-page flex h-[72px] items-center justify-between gap-5 max-md:h-16" aria-label="主导航">
          <a className="flex items-center gap-2.5 whitespace-nowrap font-extrabold" href="#top" aria-label="毛孩子洗护所首页">
            <span className="grid h-[38px] w-[38px] place-items-center rounded-full bg-mint-strong text-white shadow-[0_8px_22px_rgba(53,169,137,.28)]">
              <LineIcon>
                <path d="M11 16.5c-1.7 1.8-5.4 1.8-6.3-.2-.8-1.8 1.1-3 2.2-4.1.8-.9 1.2-2.3 2.7-2.3 1.4 0 2.1 1.1 2.9 2 .8-1 1.5-2 2.9-2 1.5 0 1.9 1.4 2.7 2.3 1.1 1.1 3 2.3 2.2 4.1-.9 2-4.6 2-6.3.2-.8-.8-2.1-.8-3 0Z" />
                <path d="M5.5 8.2a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6ZM10 6.7a1.9 1.9 0 1 0 0-3.8 1.9 1.9 0 0 0 0 3.8ZM14 6.7a1.9 1.9 0 1 0 0-3.8 1.9 1.9 0 0 0 0 3.8ZM18.5 8.2a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6Z" />
              </LineIcon>
            </span>
            <span className="max-[520px]:max-w-[142px] max-[520px]:overflow-hidden max-[520px]:text-ellipsis">毛孩子洗护所</span>
          </a>
          <div className="flex items-center gap-6 text-[15px] text-[#4a5d62] max-md:hidden">
            <a className="hover:text-mint-strong" href="#services">洗护服务</a>
            <a className="hover:text-mint-strong" href="#environment">店内环境</a>
            <a className="hover:text-mint-strong" href="#process">护理流程</a>
            <a className="hover:text-mint-strong" href="#booking">预约到店</a>
            <a className="hover:text-mint-strong" href="#reviews">客户评价</a>
          </div>
          <a className="btn" href="#booking">立即预约</a>
        </nav>
      </header>

      <main id="top">
        <section className="py-[88px] max-md:py-16" id="booking">
          <div className="container-page grid grid-cols-[.9fr_1.1fr] items-stretch gap-[30px] max-md:grid-cols-1">
            <aside className="flex min-h-[520px] flex-col justify-between rounded-lg bg-ink p-8 text-white max-md:min-h-0 max-[520px]:p-[22px]">
              <div>
                <h2 className="mb-3.5 text-4xl font-bold leading-tight">预约到店，不用等位。</h2>
                <p className="text-white/75">提交后我们会在营业时间内电话确认宠物体型、服务项目和可选时段。</p>
                <div className="mt-[34px] grid gap-4">
                  <ContactItem title="138-0000-8888" text="09:30 - 20:30">
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.7.6 2.5a2 2 0 0 1-.5 2.1L8 9.5a16 16 0 0 0 6.5 6.5l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.6.5 2.5.6a2 2 0 0 1 1.7 2Z" />
                  </ContactItem>
                  <ContactItem title="幸福路 88 号一层" text="近阳光公园东门，门口可短停">
                    <path d="M12 21s7-4.4 7-11a7 7 0 1 0-14 0c0 6.6 7 11 7 11Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </ContactItem>
                  <ContactItem title="周一至周日营业" text="节假日建议提前 1 天预约">
                    <path d="M4 4h16v16H4z" />
                    <path d="M8 2v4M16 2v4M4 10h16" />
                  </ContactItem>
                </div>
              </div>
            </aside>

            <form className="rounded-lg border border-line bg-white p-[30px] shadow-soft max-[520px]:p-[22px]" action="#">
              <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1 max-md:gap-0">
                <label className="field-label">主人姓名
                  <input className="field-control" type="text" name="owner" placeholder="例如：李女士" required />
                </label>
                <label className="field-label">联系电话
                  <input className="field-control" type="tel" name="phone" placeholder="请输入手机号" required />
                </label>
              </div>
              <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1 max-md:gap-0">
                <label className="field-label">宠物类型
                  <select className="field-control" name="pet" defaultValue="狗狗">
                    <option>狗狗</option>
                    <option>猫咪</option>
                    <option>其他小宠</option>
                  </select>
                </label>
                <label className="field-label">服务项目
                  <select className="field-control" name="service" defaultValue="基础香波洗护">
                    <option>基础香波洗护</option>
                    <option>造型修剪</option>
                    <option>皮毛深层护理</option>
                    <option>到店后确认</option>
                  </select>
                </label>
              </div>
              <div className="grid grid-cols-2 gap-4 max-md:grid-cols-1 max-md:gap-0">
                <label className="field-label">期望日期
                  <input className="field-control" type="date" name="date" />
                </label>
                <label className="field-label">期望时段
                  <select className="field-control" name="time" defaultValue="上午 09:30 - 12:00">
                    <option>上午 09:30 - 12:00</option>
                    <option>下午 13:00 - 17:00</option>
                    <option>晚上 17:30 - 20:30</option>
                  </select>
                </label>
              </div>
              <label className="field-label">宠物情况备注
                <textarea className="field-control min-h-28 resize-y" name="note" placeholder="可填写品种、体重、是否怕水、是否打结或皮肤敏感" />
              </label>
              <button className="btn" type="submit">提交预约信息</button>
            </form>
          </div>
        </section>

        <section
          className="grid min-h-[calc(100vh_-_72px)] items-end bg-[linear-gradient(90deg,rgba(20,42,43,.78)_0%,rgba(20,42,43,.54)_38%,rgba(20,42,43,.14)_70%),url('/assets/hero-pet-grooming.png')] bg-cover bg-center max-md:min-h-[720px] max-md:bg-[linear-gradient(180deg,rgba(20,42,43,.76)_0%,rgba(20,42,43,.36)_54%,rgba(20,42,43,.76)_100%),url('/assets/hero-pet-grooming.png')]"
          aria-label="宠物洗护店首屏"
        >
          <div className="container-page py-[78px] pb-16 text-white max-md:py-[72px] max-md:pb-20">
            <div className="mb-[18px] inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-2 text-sm">
              一宠一消毒 · 可视化洗护 · 温柔低应激
            </div>
            <h1 className="m-0 max-w-[680px] text-[clamp(40px,7vw,78px)] font-bold leading-none tracking-normal">
              把洗澡、吹毛和护理，变成宠物安心的一小时。
            </h1>
            <p className="my-[22px] mb-[30px] max-w-[590px] text-lg text-white/90">
              为猫咪和狗狗提供基础洗护、造型修剪、皮毛护理与寄养前清洁。提前预约，到店免排队，护理过程全程记录。
            </p>
            <div className="flex flex-wrap gap-3 max-[520px]:[&_.btn]:w-full">
              <a className="btn" href="#booking">预约洗护</a>
              <a className="btn btn-secondary" href="tel:13800008888">电话咨询</a>
            </div>
          </div>
        </section>

        <div className="container-page relative z-[2] -mt-[34px] grid grid-cols-4 overflow-hidden rounded-lg border border-line bg-white shadow-soft max-md:mt-0 max-md:w-full max-md:grid-cols-1 max-md:rounded-none">
          {[
            ["8 年", "专业洗护经验"],
            ["4800+", "服务宠物家庭"],
            ["30 分钟", "可预约到店时段"],
            ["24h", "护理记录可追溯"],
          ].map(([value, label]) => (
            <div className="border-r border-line p-6 last:border-r-0 max-md:border-b max-md:border-r-0" key={label}>
              <strong className="block text-[26px] leading-tight">{value}</strong>
              <span className="text-sm text-muted">{label}</span>
            </div>
          ))}
        </div>

        <section className="py-[88px] max-md:py-16" id="services">
          <div className="container-page">
            <div className="section-head">
              <h2 className="section-title">洗护项目清楚透明</h2>
              <p className="section-copy">按体型、毛量和护理需求报价，进店前先沟通，开始前再确认，不临时加项。</p>
            </div>
            <div className="grid grid-cols-3 gap-[18px] max-md:grid-cols-1">
              {services.map((service) => (
                <article className="card" key={service.title}>
                  <div className={`mb-[18px] grid h-[46px] w-[46px] place-items-center rounded-full text-ink ${service.tone}`}>
                    <LineIcon>{service.icon}</LineIcon>
                  </div>
                  <h3 className="mb-2 text-[21px] font-bold">{service.title}</h3>
                  <p className="mb-[18px] text-muted">{service.text}</p>
                  <div className="flex items-baseline gap-1.5 font-extrabold text-mint-strong">
                    <span>¥</span><b className="text-3xl">{service.price}</b><span>起</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#f7fbf8] py-[88px] max-md:py-16" id="environment">
          <div className="container-page">
            <div className="section-head">
              <h2 className="section-title">看得见的高端洗护环境</h2>
              <p className="section-copy">接待、洗护、造型分区清晰，使用玻璃隔断、低噪设备和可清洁材质，让宠物安心，也让主人放心。</p>
            </div>
            <div className="grid grid-cols-3 gap-[18px] max-md:grid-cols-1">
              {environments.map((item) => (
                <article className="overflow-hidden rounded-lg border border-line bg-white shadow-[0_14px_36px_rgba(54,72,76,.1)]" key={item.title}>
                  <Image className="aspect-[4/3] w-full object-cover" src={item.src} alt={item.alt} width={900} height={675} />
                  <div className="p-[22px]">
                    <span className="mb-2.5 inline-flex text-[13px] font-extrabold text-mint-strong">{item.label}</span>
                    <h3 className="mb-2 text-[21px] font-bold">{item.title}</h3>
                    <p className="text-muted">{item.text}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-[#eef8f5] py-[88px] max-md:py-16" id="process">
          <div className="container-page">
            <div className="section-head">
              <h2 className="section-title">从进店到回家都有章法</h2>
              <p className="section-copy">我们把洗护拆成可确认的步骤，减少宠物紧张，也让主人更放心。</p>
            </div>
            <div className="grid [counter-reset:step] grid-cols-4 gap-4 max-md:grid-cols-1">
              {steps.map(([title, text], index) => (
                <div className="min-h-[190px] rounded-lg border border-line/90 bg-white/70 p-6" key={title}>
                  <span className="mb-[38px] block text-[26px] font-black text-coral">{String(index + 1).padStart(2, "0")}</span>
                  <h3 className="mb-2 text-lg font-bold">{title}</h3>
                  <p className="text-[15px] text-muted">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-[88px] max-md:py-16" id="reviews">
          <div className="container-page">
            <div className="section-head">
              <h2 className="section-title">老客户愿意再来</h2>
              <p className="section-copy">洗得干净只是基础，宠物愿意配合、主人放心交付，才是我们在意的细节。</p>
            </div>
            <div className="grid grid-cols-3 gap-[18px] max-md:grid-cols-1">
              {reviews.map(([name, pet, text]) => (
                <article className="card flex min-h-[230px] flex-col justify-between" key={name}>
                  <div>
                    <div className="text-2xl font-black leading-none tracking-[3px] text-[#e9a817]">★★★★★</div>
                    <p className="my-[18px] mb-6 text-[#4f6065]">{text}</p>
                  </div>
                  <div>
                    <strong className="block">{name}</strong>
                    <span className="text-sm text-muted">{pet}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#1f2c30] py-[30px] text-white/75">
        <div className="container-page flex flex-wrap justify-between gap-5 text-sm">
          <span>© 2026 毛孩子洗护所 Pet Care Studio</span>
          <span>宠物洗护 · 造型修剪 · 皮毛护理 · 预约到店</span>
        </div>
      </footer>
    </>
  );
}

function ContactItem({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children: ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <span className="grid h-[38px] w-[38px] shrink-0 place-items-center rounded-full bg-white/10 text-sun">
        <LineIcon>{children}</LineIcon>
      </span>
      <div>
        <strong className="mb-0.5 block">{title}</strong>
        <span className="text-white/75">{text}</span>
      </div>
    </div>
  );
}
