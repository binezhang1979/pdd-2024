'use client'

import dynamic from 'next/dynamic'
import { AlertTriangle, Swords, ShieldAlert, Triangle, Globe, Database } from 'lucide-react'
import { riskFactors } from '@/data/pdd2024'
import RiskDetailCard from '@/components/RiskDetailCard'
import Tooltip from '@/components/Tooltip'

const RiskDistributionChart = dynamic(() => import('@/components/charts/RiskDistributionChart'), {
  ssr: false,
})

const levelStyles = {
  high: { badge: 'bg-red-50 text-red-600 border border-red-200', label: '高' },
  medium: { badge: 'bg-amber-50 text-amber-600 border border-amber-200', label: '中' },
  low: { badge: 'bg-green-50 text-green-600 border border-green-200', label: '低' },
}

const categoryDesc: Record<string, string> = {
  '业务与行业风险': '竞争、物流依赖、数据合规、假冒商品等核心运营风险',
  '公司架构风险': 'VIE 架构为中概股共性结构风险，ADS 持有人不直接持有运营实体股权',
  '跨境经营风险': '全球扩张面临地缘政治、多国法规和国际贸易政策变化',
  '中国经营风险': '政策法规与外汇管制等宏观环境风险，影响所有在华经营企业',
  'ADS相关风险': 'ADS 价格波动和大量出售可能影响投资者利益',
}

export default function RisksPage() {
  const totalItems = riskFactors.reduce((sum, cat) => sum + cat.items.length, 0)

  return (
    <div className="p-8">
      {/* 页眉 */}
      <div className="flex items-center gap-3 mb-8">
        <AlertTriangle className="w-7 h-7 text-pdd-accent" />
        <div>
          <h1 className="text-2xl font-bold text-pdd-navy">风险因素</h1>
          <p className="text-sm text-pdd-muted">
            年报 RISK FACTORS 章节 · 第 9-14 页 · 共 {totalItems} 项风险
          </p>
        </div>
      </div>

      {/* 核心风险速览 */}
      <div className="bg-white rounded-xl border border-pdd-border p-6 mb-8">
        <h2 className="text-base font-bold text-pdd-navy mb-5">核心风险速览</h2>
        <div className="grid grid-cols-5 gap-4">
          {[
            { icon: Swords, title: '激烈竞争', desc: '面临激烈竞争，可能失去市场份额、买家和商家', page: 'p.9' },
            { icon: ShieldAlert, title: '假冒商品', desc: '平台可能出现假冒伪劣或侵权商品，承担相应责任', page: 'p.9' },
            { icon: Database, title: '数据合规', desc: '受多国隐私和数据保护法规约束，合规成本高且法规持续演变', page: 'p.9' },
            { icon: Triangle, title: 'VIE 架构', desc: 'ADS 持有人不直接持有 VIE 股权，协议不可执行则 ADS 可能无价值', page: 'p.11' },
            { icon: Globe, title: '跨境经营', desc: '全球扩张面临地缘政治、多国法规、竞争及汇率等多重风险', page: 'p.12' },
          ].map((item) => (
            <div key={item.title} className="bg-red-50/60 rounded-xl p-5 text-center">
              <item.icon className="w-6 h-6 text-red-400 mx-auto mb-3" />
              <h3 className="text-sm font-bold text-pdd-navy mb-2">{item.title}</h3>
              <p className="text-xs text-pdd-muted leading-relaxed mb-3">{item.desc}</p>
              <span className="text-xs text-pdd-muted/60">{item.page}</span>
            </div>
          ))}
        </div>
      </div>

      {/* 顶部：类别摘要 + 风险分布饼图 */}
      <div className="grid grid-cols-3 gap-5 mb-8">
        {/* 左侧：类别摘要卡片 */}
        <div className="col-span-1 grid grid-cols-2 gap-4">
          {riskFactors.map((cat) => {
            const style = levelStyles[cat.level]
            return (
              <div
                key={cat.category}
                className="bg-white rounded-xl border border-pdd-border p-4 cursor-pointer hover:border-pdd-accent/50 hover:shadow-sm transition-all"
                onClick={() => {
                  document.getElementById(`risk-${cat.category}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }}
              >
                <span
                  className={`inline-block text-xs px-2 py-0.5 rounded-full font-medium mb-2 ${style.badge}`}
                >
                  {style.label}
                </span>
                <h3 className="text-sm font-semibold text-pdd-navy mb-1">{cat.category}</h3>
                <div className="text-3xl font-bold text-pdd-navy">{cat.items.length}</div>
                <div className="text-xs text-pdd-muted mt-1">项风险 · {cat.page}+</div>
              </div>
            )
          })}
        </div>

        {/* 右侧：风险分布 */}
        <div className="col-span-2 bg-white rounded-xl border border-pdd-border p-5">
          <h2 className="text-base font-bold text-pdd-navy">风险分布</h2>
          <p className="text-xs text-pdd-muted mb-4">按大类划分的风险因素数量占比</p>
          <div className="grid grid-cols-2 gap-4">
            {/* 左：类别说明 */}
            <div className="space-y-3">
              {riskFactors.map((cat) => (
                <div key={cat.category}>
                  <h4 className="text-xs font-medium text-pdd-navy/80">{cat.category}</h4>
                  <p className="text-xs text-pdd-muted leading-relaxed">
                    {categoryDesc[cat.category]}
                  </p>
                </div>
              ))}
            </div>
            {/* 右：饼图 */}
            <div className="h-72">
              <RiskDistributionChart />
            </div>
          </div>
        </div>
      </div>

      {/* 风险类别详情卡片 */}
      <div id="risk-业务与行业风险" className="scroll-mt-4">
      <RiskDetailCard
        category="业务与行业风险"
        categoryEn="Risks Related to Our Business and Industry"
        level="high"
        itemCount={9}
        page="摘要 p.9 · 详述 p.17"
        items={[
          {
            title: '历史业绩不代表未来，无法保证维持增长率',
            key: true,
            detail: '拼多多2015年开始商业运营，Temu 2022年上线，运营历史有限。收入从2022年 RMB 1,306亿增至2024年 RMB 3,938亿，但增长可能因消费支出下降、竞争加剧、市场增速放缓、政策变化等因素减速甚至转负。在线营销服务收入增长可能不及预期，增速下滑将严重影响投资者对公司的评估和 ADS 价格。',
            quote: 'Our growth may slow down or become negative, and revenues may decline for a number of possible reasons, some of which are beyond our control, including decreasing consumer spending, increasing competition, declining growth of our overall market or industry, the emergence of alternative business models, changes in rules, regulations, government policies or changes in general economic conditions.',
            quotePage: '详述 p.17',
            retrospect: '2024年收入增速59%仍然强劲，但交易服务占比从38%升至49.7%，收入结构正在发生根本性变化',
            retroLinks: [
              { label: 'PDD 2024 年报利润增长87%', url: 'https://www.yicaiglobal.com/news/temu-owner-pdd-jumps-after-annual-profit-surges-87' },
            ],
          },
          {
            title: '无法预判买家需求或适应行业变化，可能严重影响业务',
            detail: '电商市场和买家需求持续演变，新产品、新业务模式可能面临未知风险。多多买菜（2020年8月上线）和 Temu（2022年9月上线）均已投入大量财务和人力资源，且可能长期持续，未必能达到预期。此外，平台须持续跟进快速技术迭代、新兴行业标准和买家偏好变化，否则现有技术和系统可能被淘汰。',
            quote: 'Duo Duo Grocery, a next-day grocery pick-up service that we started in August 2020 as an extension of the Pinduoduo platform, and Temu, a global e-commerce platform that we launched in September 2022, have each in the past demanded the commitment of substantial financial, personnel and other resources, may continue to do so over a prolonged period of time and may not attract or retain enough users or otherwise perform in accordance with our expectations.',
            quotePage: '详述 p.17',
            retrospect: 'Temu 出海证明适应能力强，2024年交易服务收入增长108%至1,959亿元，接近在线营销服务收入',
            retroLinks: [
              { label: 'PDD Holdings 年报业绩', url: 'https://finance.yahoo.com/news/temu-owner-pdd-holdings-posts-103714939.html' },
            ],
          },
          {
            title: '品牌声誉受损可能严重影响业务和运营',
            detail: '拼多多和 Temu 的品牌声誉至关重要，受购物体验、商品质量与真实性、配送服务效率、售后服务等多因素影响。假冒商品的公众认知（即使不属实或系个别事件）会严重损害品牌信任。USTR 自2019年起将拼多多平台列为"恶名市场"，未来可能继续列入，对品牌和 ADS 价格造成负面影响。',
            quote: 'The Office of the U.S. Trade Representative, or USTR, has identified the Pinduoduo platform as a "notorious market" since 2019. The USTR may continue to identify the Pinduoduo platform as a notorious market in the future. The negative public perception resulting therefrom could damage our reputation, harm our business, diminish the value of our brand name and negatively affect trading price of our ADSs.',
            quotePage: '详述 pp.17-18',
            retrospect: '2025年 Temu 遭美国阿肯色、内布拉斯加、肯塔基、亚利桑那、德克萨斯等至少5州总检察长起诉，涉及数据窃取、假冒商品和欺骗性营销，品牌声誉风险已显性化',
            retroLinks: [
              { label: 'Arizona AG 起诉 Temu', url: 'https://fortune.com/2025/12/03/arizona-sues-temu-pdd-holdings-stealing-customer-data-china/' },
              { label: 'Texas AG 起诉 Temu', url: 'https://www.texasattorneygeneral.gov/news/releases/attorney-general-ken-paxton-files-fourth-anti-ccp-lawsuit-three-days-suing-temu-deceptive-marketing' },
              { label: '多州诉讼汇总', url: 'https://pirg.org/edfund/articles/does-temu-misuse-your-personal-data-more-state-attorneys-general-say-yes/' },
            ],
          },
          {
            title: '依赖第三方物流和仓储服务，中断将严重损害业务',
            key: true,
            detail: '平台商品配送依赖第三方物流、仓储运营商、自提点运营商和电子面单系统，公司无法直接控制其运营。服务中断、延迟、损坏或丢失将损害买家体验和平台声誉。部分第三方物流可能受竞争对手影响而提高运费，削弱平台商品的价格竞争力。拼多多平台2019年推出自研电子面单系统，但商家也可选用第三方面单系统，系统故障将影响配送。',
            quote: 'We do not directly control or manage the operations of these third parties... certain of these third parties may be influenced by our competitors when providing services to us or our merchants. For example, if third-party logistics service providers raise the shipping rates for delivering merchants\' products on our platforms, those products may no longer be offered at competitive prices.',
            quotePage: '详述 pp.18-19',
            retrospect: 'Temu 逐步向半托管模式转型，鼓励商家在海外建立本地仓储，以降低跨境物流依赖和配送时效风险',
            retroLinks: [
              { label: 'Temu 接近盈利与供应链转型', url: 'https://kr-asia.com/as-temu-nears-profitability-can-it-reverse-pinduoduos-market-freefall' },
            ],
          },
          {
            title: '面临激烈竞争，可能失去市场份额',
            key: true,
            detail: '电商行业竞争激烈，对手包括：(i) 主要电商平台，(ii) 大型传统和实体零售商，(iii) 专注特定品类的零售企业，(iv) 正在启动或可能推出电商业务的大型互联网公司。竞争对手可能在运营历史、品牌知名度、供应商关系、基础设施、用户规模或资源方面具有优势，可能采取更激进的定价和库存策略、更大力度的营销投入。竞争加剧可能降低盈利能力和市场份额。',
            quote: 'These current or future competitors may have longer operating histories, greater brand recognition, better supplier or merchant relationships, stronger infrastructure, larger buyer bases or greater financial, technical or marketing resources than we do. Competitors may leverage their brand recognition, experience and resources to compete with us in a variety of ways.',
            quotePage: '详述 p.19',
            retrospect: '2024年营业利润率提升至27.5%（+3.8pp），在激烈竞争中盈利能力反而增强；但Q4收入低于市场预期，增速放缓信号初现',
            retroLinks: [
              { label: 'PDD Q4收入不及预期', url: 'https://finance.yahoo.com/news/temu-parent-pdd-holdings-drops-121008337.html' },
            ],
          },
          {
            title: '受多国隐私和数据保护法规约束，合规成本高',
            detail: '在中国受《网络安全法》《数据安全法》（2021年9月生效）《个人信息保护法》（2021年11月生效）约束，拼多多平台因处理超百万用户个人数据须接受网络安全审查。2025年1月《网络数据安全管理条例》生效，数据处理涉及国家安全的须经安全审查。在亚洲其他国家受日本、韩国、新加坡等数据保护法约束。在美国受 CCPA/CPRA 等隐私法约束。在欧盟和英国受 GDPR 约束，违规可面临巨额罚款、监管调查和民事索赔。',
            quote: 'Under the Cybersecurity Review Measures, any network platform operator that handles the personal data of more than one million users must apply for a cybersecurity review before it makes any public offering on a stock exchange outside of the PRC. On January 1, 2025, the Regulations on Network Data Security Management came into effect, requiring network data processors to undergo a national security review if their data processing activities impact or may impact national security.',
            quotePage: '详述 pp.19-21',
            retrospect: '风险已兑现：2025年韩国因违反 PIPA 罚款约98万美元；欧盟委员会7月认定 Temu 违反《数字服务法》(DSA)，面临最高全球年营收6%的罚款；尼日利亚2月亦启动数据隐私调查',
            retroLinks: [
              { label: '韩国罚款98万美元', url: 'https://www.cpomagazine.com/data-protection/temu-privacy-law-violations-over-south-korean-data-transfer-rules-land-a-982000-fine/' },
              { label: '欧盟认定违反 DSA', url: 'https://www.euronews.com/next/2025/07/28/eu-commission-finds-temu-in-breach-of-online-platform-rules' },
              { label: '尼日利亚启动调查', url: 'https://techpoint.africa/news/ndpc-launches-investigation-into-temu/' },
            ],
          },
          {
            title: '平台可能出现假冒伪劣或侵权商品，承担相应责任',
            detail: '平台商品由商家自行采购和供应，可能面临假冒、侵权或误导性信息的指控和诉讼。公司已采取严格措施（品牌合作验真、线下调查、上架前拦截、下架假冒商品、关闭高风险店铺、冻结违规商家账户），但未必总能及时有效。直播功能中实时交流内容难以完全审核，可能出现违法或侵权内容。商家可能从事虚假交易刷单。历史上曾有员工接受商家贿赂换取优待的案例，公司采取零容忍政策。美国 DMCA 安全港条款在其他司法管辖区不一定适用。',
            quote: 'We have adopted strict measures, including but not limited to, proactively verifying the authenticity and authorization of products sold on our platforms through working with brands and conducting offline investigations, blocking prior to product launch, or immediately taking down any counterfeit or illegal products... but these measures may not always be successful or timely.',
            quotePage: '详述 pp.21-23',
            retrospect: '2025年 Brandy Melville 起诉 Temu 使用其官网原图销售仿冒品；Twenty One Pilots 起诉 Temu 售卖大量盗版周边；亚利桑那州指控平台充斥仿冒 Fender、Arizona Cardinals 等品牌商品',
            retroLinks: [
              { label: 'Brandy Melville 诉 Temu', url: 'https://www.fashiondive.com/news/brandy-melville-sues-temu/757044/' },
              { label: 'Twenty One Pilots 诉 Temu', url: 'https://consequence.net/2025/09/twenty-one-pilots-temu-lawsuit/' },
              { label: 'Arizona AG 假冒商品指控', url: 'https://www.axios.com/local/phoenix/2025/12/02/arizona-sues-temu-data-theft-fake-gear' },
            ],
          },
          {
            title: '可能面临消费者保护法下的产品责任索赔',
            detail: '平台商品若存在设计或制造缺陷导致人身伤害或财产损失，公司可能面临诉讼（虽非卖方或制造商）。公司未购买产品责任保险。中国《电商法》下，多多买菜生鲜产品致害消费者的，平台可能承担责任。平台运营者未能提供侵权商家真实信息的须赔偿消费者。2021年3月市场监管总局对五家平台（含拼多多 150 万元）处以共 650 万元不公平定价罚款。2022年8月反垄断法修订加严并购审查要求。Temu 在海外受美国 CPSC、欧盟《通用产品安全条例》等消费者保护法约束，违规产品可能被强制召回。',
            quote: 'We do not maintain product liability insurance for products transacted on our platforms, and our rights of indemnity from the merchants or suppliers on our platforms may not adequately cover us for any liability we may incur.',
            quotePage: '详述 pp.23-25',
            retrospect: '2025年内布拉斯加州诉讼指控 Temu 应用含恶意软件功能、涉及强迫劳动供应链问题；截至2026年2月，阿肯色、肯塔基、内布拉斯加、亚利桑那、德克萨斯等至少5州发起消费者保护诉讼',
            retroLinks: [
              { label: 'Nebraska AG 诉讼详情', url: 'https://www.gtlaw.com/en/insights/2025/6/nebraska-attorney-general-files-lawsuit-against-temu-alleging-consumer-protection-violations' },
              { label: 'Kentucky AG 诉 Temu', url: 'https://natlawreview.com/article/kentucky-attorney-general-sues-temu-over-alleged-privacy-violations' },
            ],
          },
          {
            title: '营销广告和商业行为可能受到监管审查',
            detail: '各运营地区均有营销广告和商业行为法规，全球监管机构日益关注"暗黑模式"（在用户不知情下通过欺骗性手法操纵用户行为），受 GDPR、数字服务法、美国联邦和州法律等约束。公司已面临多个司法管辖区的调查和执法行动。此外，公司面临多国税务义务和数字服务税的变化风险，包括追溯征税的可能性，合规系统可能来不及适应新规。',
            quote: 'Regulators around the world are increasingly scrutinizing the use of "dark patterns," or practices that can allegedly manipulate users\' behavior, often without their knowledge or consent, through the use of deceptive techniques. These practices are regulated by numerous laws globally, such as the GDPR, Digital Services Act, and Unfair Commercial Practices Directive in Europe and various federal and state laws in the U.S.',
            quotePage: '详述 pp.25-26',
            retrospect: '2025年9月 FTC 以违反《INFORM 消费者法案》对 Temu 处以200万美元罚款，系该法首例执法案件；指控其未披露高销量第三方卖家身份信息，未提供可疑活动举报机制',
            retroLinks: [
              { label: 'FTC 首例 INFORM 法案执法', url: 'https://www.ftc.gov/business-guidance/blog/2025/09/first-inform-consumers-act-enforcement-case-filed-against-online-marketplace-temu' },
              { label: 'FTC 案件详情', url: 'https://www.ftc.gov/legal-library/browse/cases-proceedings/232-3096-whaleco-inc-dba-temu-us-v' },
            ],
          },
        ]}
      />
      </div>

      <div id="risk-公司架构风险" className="scroll-mt-4">
      <RiskDetailCard
        category="公司架构风险"
        categoryEn="Risks Related to Our Corporate Structure"
        level="high"
        itemCount={6}
        page="摘要 p.11 · 详述 p.40"
        items={[
          {
            title: 'PRC 政府认定 VIE 合同安排不合规，ADS 可能贬值或变为无价值',
            key: true,
            detail: '中国法律限制外资持有增值电信服务（VATS）公司超过50%股权。公司通过杭州微米与 VIE（杭州埃米）签订合同安排（股东投票权委托、股权质押、独家咨询与服务、独家期权等协议）来控制 VIE 并合并其财务。VIE 及子公司2024年贡献总收入的22.5%。中国法律顾问认为合同安排合法有效，但整体合同安排从未在中国法院接受过司法检验。若被认定违规，可能面临吊销营业执照、限制运营、罚没收入、要求终止合同安排等处罚。此外，2020年生效的《外商投资法》对合同安排是否构成"外商投资"未做明确规定，未来可能出台将合同安排归类为外商投资的法规，带来重大不确定性。',
            quote: 'The legality and enforceability of our contractual arrangements, as a whole, have not been tested in any PRC court, and we cannot guarantee you that the contractual arrangements, as a whole, would ultimately be legal or enforceable if they were to be tested in a PRC court.',
            quotePage: '详述 pp.40-42',
            retrospect: 'VIE 收入占比持续下降（2022年56.2% → 2024年22.5%），结构性风险敞口在收窄。2025年1月3日公司更新了股东投票权委托协议和股权质押协议，表明 VIE 架构仍在积极维护中。中国《外商投资法》对 VIE 的法律地位仍未明确，监管模糊性持续存在',
            retroLinks: [
              { label: 'VIE 架构风险深度分析 (CII, 2025.8)', url: 'https://www.cii.org/Files/publications/Behind-the-Veil-Risks-of-Chinese-Companies-and-the-VIE-Structure-Aug-2025.pdf' },
              { label: '中国《外商投资法》2025回顾', url: 'https://www.debevoise.com/insights/publications/2025/03/chinas-foreign-investment-law-a-look-back-and' },
              { label: 'PDD 2024 年报 (20-F)', url: 'https://www.sec.gov/Archives/edgar/data/1737806/000141057825000951/pdd-20241231x20f.htm' },
            ],
          },
          {
            title: 'PDD Partnership 制度可能限制股东任命董事和CEO的权利',
            detail: '根据现行公司章程，PDD Partnership 生效后有权提名执行董事（董事会5人以下提名2人，5-9人提名3人）和CEO候选人。CEO候选人由提名和公司治理委员会审批，若连续3名候选人未获通过，董事会可自行提名。合伙人利益可能与普通股东不一致，例如合伙人薪酬由合伙人委员会在董事会批准的奖金总额内自行分配，可能偏重运营和财务目标而非股东预期。',
            quote: 'Each year, once an aggregate bonus pool is approved by the board of directors, the partnership committee of the PDD Partnership will make further determinations as to, among other things, the allocation of the current bonus pool among all partners and these allocations may not be entirely aligned with the interest of shareholders who are not partners.',
            quotePage: '详述 pp.42-43',
            retrospect: '截至2024年末已无 Class B 股份流通，黄峥已转让所有超级投票权。PDD Partnership 制度尚未正式生效，但公司章程中95%投票权修改门槛意味着该制度一旦启动将极难撤回',
            retroLinks: [
              { label: 'PDD 治理架构概览', url: 'https://investor.pddholdings.com/corporate-governance/governance-overview/' },
              { label: 'PDD 股东持股结构', url: 'https://matrixbcg.com/blogs/owners/pddholdings' },
            ],
          },
          {
            title: '依赖 VIE 合同安排，运营控制力不如直接持股',
            detail: 'VIE 及子公司2022-2024年分别贡献合并总收入的56.2%、45.7%和22.5%。合同安排在提供运营控制方面可能不如直接股权持有有效——VIE 及其股东可能违反合同约定、以损害公司利益的方式经营或采取不利行动。若拥有直接股权，公司可通过股东权利更换董事会进而影响管理层和运营层；但在合同安排下只能依赖对方履约。发生争议须通过中国法律程序解决，结果存在不确定性。',
            quote: 'If we had direct ownership of the VIE, we would be able to exercise our rights as a shareholder to effect changes in the board of directors of the VIE, which in turn could implement changes, subject to any applicable fiduciary obligations, at the management and operational level. However, under the current contractual arrangements, we rely on the performance by the VIE and its shareholders of their obligations under the contracts to exercise control over the VIE.',
            quotePage: '详述 p.43',
            retrospect: '2025年1月3日公司更新了全套 VIE 合同安排（包括修订并重述的股东投票权委托协议和股权质押协议），持续强化合同约束力',
            retroLinks: [
              { label: 'PDD 2024 年报 VIE 协议披露', url: 'https://www.sec.gov/Archives/edgar/data/1737806/000141057825000951/pdd-20241231x20f.htm' },
            ],
          },
          {
            title: 'VIE 或其股东未履行合同义务将严重影响业务',
            detail: 'VIE 股东已通过投票权委托协议不可撤销地授权杭州微米行使其股东权利，但若 VIE 或其股东未能履约，公司可能需要承担大量成本通过中国法律途径强制执行。中国法律下的救济手段（特定履行、禁令、损害赔偿）可能不如其他法域有效。所有合同安排受中国法律管辖并在中国仲裁解决，仲裁裁决具有终局性不可上诉，但败诉方不执行时需通过法院认可程序强制执行，额外增加时间和成本。',
            quote: 'There are very few precedents and little formal guidance as to how contractual arrangements in the context of a VIE should be interpreted or enforced under PRC law. There remain significant uncertainties regarding the ultimate outcome of such arbitration should legal action become necessary.',
            quotePage: '详述 pp.43-44',
            retrospect: '陈磊持股86.6%、赵佳臻持股13.4%的 VIE 股权结构未变。2025年初更新的合同安排在法律文本层面做了强化，但执行层面的不确定性仍由中国司法环境决定',
            retroLinks: [
              { label: 'PDD 2024 年报 VIE 协议披露', url: 'https://www.sec.gov/Archives/edgar/data/1737806/000141057825000951/pdd-20241231x20f.htm' },
            ],
          },
          {
            title: 'VIE 股东可能与公司存在潜在利益冲突',
            detail: '陈磊（86.6%）和赵佳臻（13.4%）同时是 VIE 股东和公司员工，可能产生利益冲突——他们可能违反或拒绝续签合同安排，或以损害公司利益的方式行事（如延迟付款）。公司目前无专门的利益冲突解决机制，仅依赖独家期权安排和开曼法下董事的忠实义务。VIE 股东的配偶已签署同意函承诺不对股权提出主张，合同也规定对继承人具有约束力，但无法保证这些约定能被有效执行。若 VIE 股东离婚、继承等情形导致股权落入不受合同约束的第三方手中，公司可能丧失对 VIE 的控制。',
            quote: 'Currently, we do not have any arrangements to address potential conflicts of interest between these shareholders and our company, except that we could exercise our purchase option under the exclusive option arrangements with these shareholders to request them to transfer all of their equity interests in the VIE to a PRC entity or individual we designate, to the extent permitted by PRC law.',
            quotePage: '详述 pp.44-45',
            retrospect: '陈磊和赵佳臻继续担任联席CEO和 VIE 股东的双重角色，利益冲突的结构性风险未变。但 VIE 收入占比降至22.5%，即使出现最坏情形，财务影响范围较此前已大幅缩小',
            retroLinks: [
              { label: 'PDD 董事会成员', url: 'https://investor.pddholdings.com/corporate-governance/board-of-directors' },
            ],
          },
          {
            title: 'VIE 合同安排面临税务审查、破产清算和公章安全风险',
            detail: '税务风险：中国税务机关可能认定 VIE 合同安排未按公允原则定价，通过转让定价调整增加 VIE 税负（减少费用抵扣），并可能加征滞纳金和罚款。破产风险：VIE 及子公司持有知识产权、经营场所和 VATS 许可证等关键资产，若 VIE 破产清算，独立第三方债权人可能对这些资产主张权利，导致公司无法继续部分或全部业务。公章风险：中国公司的公章具有法律代表效力（即使无签名），若公章保管不善、被盗用或被未授权使用，可能严重损害公司治理并导致相关实体被迫履行未经授权的文件义务。',
            quote: 'We could face material and adverse tax consequences if the PRC tax authorities determine that the VIE contractual arrangements were not entered into on an arm\'s length basis in such a way as to result in an impermissible reduction in taxes under applicable PRC laws and regulations.',
            quotePage: '详述 pp.45-46',
            retrospect: '目前无公开信息显示 VIE 合同安排遭到税务机关调整或挑战，但此类风险具有长期潜伏性质。VIE 收入占比降至22.5%在一定程度上降低了税务调整的财务影响',
            retroLinks: [
              { label: 'PDD 2024 年报 (20-F)', url: 'https://www.sec.gov/Archives/edgar/data/1737806/000141057825000951/pdd-20241231x20f.htm' },
            ],
          },
        ]}
      />
      </div>

      <div id="risk-跨境经营风险" className="scroll-mt-4">
      <RiskDetailCard
        category="跨境经营风险"
        categoryEn="Risks Related to Our Multi-jurisdictional Operations"
        level="medium"
        itemCount={3}
        page="摘要 p.12 · 详述 p.48"
        items={[
          {
            title: '全球扩张进入不熟悉市场，面临多重风险',
            key: true,
            detail: '公司通过2022年9月上线的 Temu 开始多司法管辖区运营，仍处于全球化早期阶段。面临的固有风险包括：国际地缘政治紧张与事件、各司法管辖区政治社会经济条件差异、本地和区域竞争、汇率波动、全球运营人员招聘和管理困难、全球/区域/本地履约和技术基础设施限制，以及更高的全球化运营成本。扩张进入新市场和新国家可能加剧上述风险，未必能成功。',
            quote: 'We began our business operations in multiple jurisdictions through the launch of the Temu platform in September 2022. As we continue to expand our global operations, we face risks associated with expanding into markets where we have limited or no experience and where we may be less well-known or have fewer local resources.',
            quotePage: '详述 p.48',
            retrospect: '风险已显著兑现：印尼2024年10月禁止 Temu 以保护本地中小企业；越南同月因未完成注册暂停 Temu；乌兹别克斯坦2025年3月封锁访问。多国以保护本地零售商为由限制 Temu 进入',
            retroLinks: [
              { label: '印尼禁止 Temu (SCMP)', url: 'https://www.scmp.com/week-asia/economics/article/3281503/indonesia-bans-temu-over-fears-chinese-shopping-giant-will-destroy-local-smes' },
              { label: '越南暂停 Temu 运营', url: 'https://finance.yahoo.com/news/temus-southeast-asian-foray-runs-093000022.html' },
              { label: 'Temu 全球扩张受阻分析', url: 'https://equalocean.com/analysis/2024112221200' },
            ],
          },
          {
            title: '受多个司法管辖区大量法律法规约束，合规成本高',
            key: true,
            detail: '业务受各运营地法律法规约束，涵盖：贸易保护（进出口管制、关税）、数据隐私与保护、网络安全、消费者保护、产品责任、在线支付与资金转移、货币兑换管制、营销广告、知识产权保护、劳动法、信任与安全、供应链合规、以及竞争法等。各司法管辖区之间法规差异大且持续演变，不同司法管辖区的法律法规和政策还可能存在冲突。合规可能需要调整业务实践以适应本地要求，遵守当地法律（如内容审查、向当局提供用户信息）还可能损害品牌声誉。',
            quote: 'compliance challenges due to the different laws and regulatory environments of the jurisdictions where we operate, including, but not limited to those related to trade protection (including import and export control, custom duties and tariffs), data privacy and protection, network security, consumer protection, product liability, online payments and money transmission, funds transfer, currency exchange controls, marketing and advertising, intellectual property protection, employment and labor, trust and safety, supply chain compliance, and competition',
            quotePage: '详述 p.48',
            retrospect: '2025年欧盟委员会7月初步认定 Temu 违反《数字服务法》(DSA)，指其未充分评估平台非法产品风险（如不合规婴儿玩具、小型电子产品），面临最高全球年营收6%的罚款。调查还涉及成瘾性设计、推荐系统透明度等问题',
            retroLinks: [
              { label: '欧盟委员会初步裁定 (官方)', url: 'https://ec.europa.eu/commission/presscorner/detail/en/ip_25_1913' },
              { label: 'Temu 违反 DSA 详情 (Fortune)', url: 'https://fortune.com/europe/2025/07/29/online-giant-china-temu-under-fire-europe-millions-users-face-high-risk-encountering-illegal-products-regulators/' },
              { label: 'DSA 执法详解 (Fashion Dive)', url: 'https://www.fashiondive.com/news/temu-eu-comission-illegal-product-risk-assesment/756148/' },
            ],
          },
          {
            title: '国际贸易投资政策变化和国际关系紧张可能严重影响业务',
            key: true,
            detail: '国际贸易投资政策变化、国际关系紧张升级、以及海关和其他当局（特别是针对中国）的审查加强，可能对业务和经营业绩产生严重不利影响。关税、配额、禁运、保障措施、海关限制或其他贸易壁垒的实施等不利行动可能增加成本、限制市场准入、影响供应链。各国政府可能实施的投资审查或限制也可能影响公司的全球扩张能力。进一步扩张可能加剧这些风险。',
            quote: 'As we expand further into new and existing countries, regions and markets, these risks could intensify, and efforts we make to expand our business and operations globally may not be successful. Failure to successfully expand globally and manage the complexity of our global operations could materially and adversely affect our business, financial condition and results of operations.',
            quotePage: '详述 p.48',
            retrospect: '此项风险在2025年剧烈兑现：美国2025年5月2日正式取消对华小额包裹（$800以下）de minimis 免税政策，关税高达120%或每件$100。Temu 被迫暂停中国直发美国业务，全面转向美国本地卖家和本地仓发货模式。2025年7月美国签署法案将于2027年对所有国家取消商业包裹 de minimis 免税',
            retroLinks: [
              { label: 'Trump 取消对华 de minimis (NPR)', url: 'https://www.npr.org/2025/04/04/nx-s1-5350588/temu-shein-tariff-shopping' },
              { label: 'Temu 暂停中国直发美国 (CBS)', url: 'https://www.cbsnews.com/news/temu-halts-shipments-to-us-from-china-de-minimis-tariffs/' },
              { label: 'Temu/Shein 面临高额关税 (CNBC)', url: 'https://www.cnbc.com/2025/05/06/temu-shein-face-big-us-tariffs-dont-count-them-out-experts-say.html' },
              { label: '中美贸易协议部分削减关税 (Axios)', url: 'https://www.axios.com/2025/05/12/china-trade-deal-shein-temu-trump' },
            ],
          },
        ]}
      />
      </div>

      <div id="risk-中国经营风险" className="scroll-mt-4">
      <RiskDetailCard
        category="中国经营风险"
        categoryEn="Risks Related to Doing Business in China"
        level="medium"
        itemCount={10}
        page="摘要 p.13 · 详述 p.51"
        items={[
          {
            title: '大量资产和运营位于中国，受政治经济社会条件重大影响',
            key: true,
            detail: '公司大量资产和运营在中国，业务受中国政治、经济和社会环境的重大影响。中国经济增速自2010年以来放缓（2024年GDP增速5.0%），且发展不均衡。政府在资源配置、货币政策、产业扶持等方面仍发挥重大作用。经济下滑可能导致商家需求显著减少；此外，持有的大量现金及短期投资面临金融机构偿付能力和市场流动性风险。',
            quote: 'A significant portion of our assets and operations is located in China. Accordingly, our business, financial condition, results of operations and prospects may be influenced to a significant degree by political, economic and social conditions in China generally.',
            quotePage: '详述 p.51',
            retrospect: '2025年中国监管层对电商"仅退款"政策进行专项整治，市场监管总局和商务部约谈拼多多等平台。至2025年7月，拼多多、京东、淘宝、抖音、快手等主要电商平台均终止"仅退款不退货"政策，改由商家自行处理售后',
            retroLinks: [
              { label: '北京约谈PDD整改"仅退款" (SCMP)', url: 'https://www.scmp.com/tech/big-tech/article/3290555/why-beijing-has-put-e-commerce-sectors-refund-only-policy-and-pdd-under-scrutiny' },
              { label: '中国电商巨头修订退款规则 (China Daily)', url: 'https://www.chinadaily.com.cn/a/202504/24/WS6809a501a3104d9fd382143f.html' },
              { label: '中国终止"仅退款"政策', url: 'https://www.ecommercenorthamerica.org/2025/04/24/china-ends-refund-without-return-ecommerce/' },
            ],
          },
          {
            title: '法律法规体系存在不确定性，互联网行业监管复杂且快速演变',
            detail: '中国法律体系为成文法体系，先前判例参考价值有限，法规解释和执行存在不确定性，且部分政策可能具有溯及力。互联网行业法规尤其新且快速演变，PRC政府严格监管外资持股和许可证要求。公司仅通过合同控制拼多多平台（因外商投资限制），若被认定缺少必要许可证，政府有权处以罚款、没收收入或吊销营业执照。',
            quote: 'The PRC legal system is a civil law system based on written statutes. Unlike the common law system, prior court decisions under a civil law system may be cited for reference but have limited precedential value.',
            quotePage: '详述 pp.52-53',
            retrospect: '2025年中国对互联网平台推出新的信息报告规则，要求平台提交运营者和员工的基本信息及收入数据。此外，中国证监会2025年5月表态支持科技企业赴美港上市，但要求充分信息披露，监管态度偏向务实开放',
            retroLinks: [
              { label: '中国平台新信息报告规则', url: 'https://www.china-briefing.com/news/china-platform-information-reporting-rules/' },
              { label: '互联网平台新税务报告义务', url: 'https://www.morganlewis.com/pubs/2025/10/chinas-new-tax-reporting-rules-are-a-game-changer-for-overseas-internet-platforms' },
            ],
          },
          {
            title: 'PRC 政府对业务运营拥有重大监督和自由裁量权',
            detail: 'PRC政府对公司业务运营有重大监督权和自由裁量权，已发布影响多个行业的法规和政策，并可能随时发布新法规或政策干预运营。政府已表明意图加强对境外上市和外商投资中国公司的监管。若未能遵守新的法规、政策或要求，执法行动可能随时介入，导致运营和ADS价值发生重大不利变化，甚至使ADS大幅贬值或变为无价值。',
            quote: 'The PRC government has significant oversight and discretion over the conduct of our business... any such actions could significantly limit or completely hinder our ability to offer or continue to offer our ADSs to investors and cause the value of our ADSs to significantly decline or become worthless.',
            quotePage: '详述 p.53',
          },
          {
            title: '优惠税率取消或被认定为居民企业可能带来不利税务后果',
            detail: '上海寻梦和核桃上海被认定为"高新技术企业"享受15%优惠税率（至2026年），深圳前海新智江同享15%优惠（至2025年）。优惠取消将直接增加税负。此外，若公司"实际管理机构"被认定在中国境内，将被视为"居民企业"，按25%税率对全球收入征税；非居民企业股东的股息可能被征10%预提税，个人股东面临20%税率。通过中间控股公司间接转让中国居民企业股权也面临10%企业所得税风险。',
            quote: 'If the PRC tax authorities determine that we are a mainland China resident enterprise for enterprise income tax purposes, we could be subject to PRC tax at a rate of 25% on our worldwide income, which could materially reduce our net income.',
            quotePage: '详述 pp.53, 58-59',
          },
          {
            title: '依赖中国子公司分红和资金划拨，受外汇管制和法定公积金限制',
            detail: '作为开曼控股公司，依赖中国子公司分红和VIE服务费满足资金需求。PRC法律要求子公司从累计利润中提取至少10%作为法定公积金（至注册资本50%），该部分不可分配。人民币收入受外汇管制，资本项下汇出需SAFE审批。向中国子公司的贷款受规模限制并须政府登记，外商投资企业资本金使用受严格用途限制（不得用于证券投资、非关联企业贷款等）。政府可能实施更严格的外汇政策，限制公司利用境内现金满足境外资金需求。',
            quote: 'Cash held by our mainland China subsidiaries and the VIE and its subsidiaries... may not be available to fund operations or for other use outside of mainland China due to regulatory restrictions and limitations on currency conversion, cross-border transactions and cross-border capital flows.',
            quotePage: '详述 pp.54-55',
            retrospect: '2025年9月外汇局（SAFE）发布跨境投融资外汇改革通知，首次明确允许外商投资企业以境内产生的外币利润进行境内再投资，并推出新的税收优惠（2025-2028年再投资额10%可抵扣所得税）。外汇管制总体趋势有所放松',
            retroLinks: [
              { label: 'SAFE 放宽跨境投资外汇管制', url: 'https://www.nortonrosefulbright.com/en/knowledge/publications/7ece4ae5/safe-further-eases-control-over-fdi-and-cross-border-capital-account-transactions' },
              { label: '2025中国外汇新规详解', url: 'https://www.china-briefing.com/news/chinas-fx-rules-in-2025-new-measures-ease-cross-border-investment/' },
            ],
          },
          {
            title: '并购受监管限制，VIE 结构纳入反垄断审查范围',
            detail: '《外国投资者并购境内企业的规定》要求涉及重要行业、国家经济安全等情形须商务部预先通知，增加了并购程序和时间成本。达到营业额门槛的并购须经商务部反垄断审查批准后方可完成。2021年反垄断指南明确将VIE结构纳入SAMR合并审查范围。此外，涉及军事和国家安全关键行业的收购须经安全审查。违反反垄断法规可能导致政府调查、诉讼和处罚。',
            quote: 'Concentrations involving companies with VIE structure fall within the scope of the SAMR\'s merger control review if certain reporting thresholds are met.',
            quotePage: '详述 p.56',
          },
          {
            title: '中国居民境外投资登记及员工股权激励计划合规要求',
            detail: 'SAFE第37号通知要求中国居民就境外投资活动向SAFE登记，并在标的公司发生重大变更（更名、股东变动、增减资、股权转让、合并分立等）时及时更新。股东未完成登记可能导致子公司被禁止分配利润或减资所得。此外，PRC公民参与境外上市公司股票激励计划须通过合格代理机构向SAFE登记，未完成登记最高可处实体30万元、个人5万元罚款。员工行权须缴纳个人所得税，公司有代扣代缴义务。',
            quote: 'If our shareholders who are mainland China residents fail to make the required registration or to update the previously filed registration, our mainland China subsidiaries may be prohibited from distributing their profits or the proceeds from any capital reduction, share transfer or liquidation to us.',
            quotePage: '详述 pp.56-57',
          },
          {
            title: '境外上市须向 CSRC 备案，未来融资受制于监管审批',
            detail: '2023年3月31日起实施的备案制要求境外上市须向CSRC备案，后续增发需在完成后3个工作日内备案。2024年负面清单要求从事禁止业务的公司境外上市须获政府审批。若未来被要求补办审批或备案，可能面临罚款、限制境外分红、减少在华运营特权等处罚。CSRC或其他监管机构还可能要求暂停尚未交割的境外发行，给已参与交易的投资者带来结算风险。',
            quote: 'If it is determined in the future that approval and filing from the CSRC or other regulatory authorities... are required for our offerings, it is uncertain whether we can or how long it will take us to obtain such approval or complete such filing procedures.',
            quotePage: '详述 pp.59-60',
            retrospect: '中国证监会2025年整体态度偏务实，支持科技企业海外上市。但 Shein 赴美 IPO 因证监会和国家安全审查未通过而搁置，表明审批并非走过场。CSRC 对 VIE 架构企业要求律师验证架构合法性并说明风险应对措施',
            retroLinks: [
              { label: 'CSRC 海外上市备案要求', url: 'https://arc-group.com/csrc-requirements-overseas-listing/' },
              { label: 'VIE 架构与 CSRC 备案', url: 'https://www.investmentlawwatch.com/2023/04/12/peoples-republic-of-china-overseas-listing-via-vie-structure-becoming-subject-to-csrc-filings/' },
            ],
          },
          {
            title: '境外诉讼执行与跨境调查取证面临障碍',
            detail: '公司为开曼群岛注册，大量运营在中国，大部分董事和高管为非美国居民。中美之间没有相互承认和执行判决的条约，PRC法院可能不执行违反基本原则或国家主权安全的外国判决。PRC证券法第177条明确禁止境外证券监管机构在中国境内直接调查或取证，中美缺乏有效的监管合作机制，增加了投资者跨境维权难度。',
            quote: 'According to Article 177 of the PRC Securities Law... no securities regulator outside of China is allowed to directly conduct investigations or collect evidence within the territory of the PRC.',
            quotePage: '详述 pp.54, 61',
          },
          {
            title: 'PCAOB 审计检查与 HFCAA 退市风险',
            key: true,
            detail: <>根据<Tooltip trigger="HFCAA"><span className="block text-sm font-semibold text-pdd-navy mb-1.5">HFCAA —《外国公司问责法》</span><span className="block text-sm text-pdd-navy leading-relaxed"><span className="font-medium">Holding Foreign Companies Accountable Act</span>（HFCAA）是美国于 2020 年通过的联邦法律。核心规定：若 PCAOB（美国公众公司会计监督委员会）连续两年无法对发行人的审计机构进行检查，SEC 将禁止该公司证券在美国证券交易所交易。</span><span className="block text-sm text-pdd-navy leading-relaxed mt-1.5">PDD 的审计师位于中国，此前受中国法律限制，PCAOB 无法进入检查。2022 年底，PCAOB 首次完成对中国大陆及香港会计师事务所的全面检查，暂时解除了退市威胁。但年报仍将其列为风险因素，因为 PCAOB 的检查权限可能在未来再次受到限制。</span></Tooltip>，若 PCAOB 连续两年无法全面检查公司审计师，SEC 将禁止 ADS 在美国交易。公司审计师位于中国大陆，PCAOB此前无法完全检查。2022年5月公司被SEC列为"被识别发行人"。2022年12月PCAOB宣布首次完成对中国大陆及香港审计机构全面检查，暂时解除退市威胁。但PCAOB每年重新评估检查权限，若未来再次无法全面检查，公司将在连续两年后被禁止交易。截至本年报日期，PCAOB未发布新的无法检查认定。</>,
            quote: 'Our ADSs may be prohibited from trading in the United States under the HFCA Act in the future if the PCAOB is unable to inspect or investigate completely auditors located in mainland China or Hong Kong. The delisting of the ADSs, or the threat of their being delisted, may materially and adversely affect the value of your investment.',
            quotePage: '详述 pp.60-61',
            retrospect: 'PCAOB 持续保持对中国审计机构的检查权限，截至本年报日期未发布新的"无法全面检查"认定。PDD 预计提交本年报后不会被识别为 HFCAA 被识别发行人。但2025年5月美中资本市场工作组讨论仍在进行中，学术研究指出检查权限仍可能因地缘政治变化而受阻',
            retroLinks: [
              { label: 'PCAOB 中国检查权限进展', url: 'https://www.jgacpa.com/the-pcaob-and-china-whats-happened-since-the-hfcaa-became-law' },
              { label: '中概股退市风险分析 (2025)', url: 'https://s3.us-east-1.amazonaws.com/web.nacva.com/JFIA/Issues/JFIA-2025-No1-5.pdf' },
              { label: 'HFCAA 合规披露趋势 (Mayer Brown)', url: 'https://www.mayerbrown.com/en/insights/publications/2025/04/market-trends-disclosure-on-the-holding-foreign-companies-accountable-act' },
            ],
          },
        ]}
      />
      </div>

      <div id="risk-ADS相关风险" className="scroll-mt-4">
      <RiskDetailCard
        category="ADS相关风险"
        categoryEn="Risks Related to Our ADSs"
        level="low"
        itemCount={7}
        page="摘要 p.14 · 详述 p.61"
        items={[
          {
            title: 'ADS 交易价格可能大幅波动，投资者可能遭受重大损失',
            key: true,
            detail: 'ADS 价格受多种因素影响，包括经营业绩波动、行业竞争格局变化、宏观经济环境、中美关系、分析师预期调整及中概股整体市场情绪。做空机构可能发布不利报告以制造负面市场动能。此外，证券集体诉讼在股价波动期频发（公司已披露相关待决诉讼），需耗费大量管理层精力和资源应对，且无论结果如何都可能损害声誉和未来融资能力。',
            quote: 'The trading price of our ADSs may be volatile and could fluctuate widely due to factors beyond our control... We have been the subject of short selling, and it is not clear what long-term effect such negative publicity could have on us.',
            quotePage: '详述 pp.61-63',
            retrospect: 'ADS 历史波动剧烈：2021年2月触及历史高点约 $203 后全年暴跌约67%至 $56 附近（受中概股监管风暴冲击）；2024年再度全年下跌33.4%，52周区间约 $87-$139。管理层在2024年Q3业绩会上承认竞争加剧、盈利能力将长期承压，直接触发股价急跌。公司坐拥约 $380 亿净现金（超过特斯拉），是全球最大的既未派息也未回购的上市公司现金储备',
            retroLinks: [
              { label: 'PDD 2024年下跌33.4%分析 (Nasdaq)', url: 'https://www.nasdaq.com/articles/pdd-holdings-falls-334-2024-time-comeback-2025' },
              { label: 'PDD 为最大未分红现金储备公司 (Fortune)', url: 'https://fortune.com/2024/09/01/temu-parent-pdd-cash-holdings-tesla-dividends-share-buybacks-china/' },
            ],
          },
          {
            title: '2025年可转债转换及未来增发可能稀释现有股东权益',
            detail: '2025年到期可转债（剩余本金 US$7.39 亿）如被转换为 ADS 将稀释现有股东权益。可转债的存在还可能鼓励市场参与者做空 ADS 进行套利交易，对价格形成下行压力。此外，公司未来可能通过配股方式分配权利，ADS 持有人可能因证券法注册要求而无法参与配股，导致持股被动稀释。',
            quote: 'The conversion of some or all of the 2025 Notes, will dilute the ownership interests of existing shareholders... the existence of the 2025 Notes may encourage short selling by market participants because the conversion of the 2025 Notes could depress the price of our ADSs.',
            quotePage: '详述 pp.62, 66',
          },
          {
            title: '大量 ADS 出售或可供出售可能压低市场价格',
            detail: '大股东的大规模减持可能对 ADS 价格产生下行压力并削弱公司未来通过股权融资的能力。黄峥通过关联实体持有24.8%股份（截至2025年3月），腾讯持有13.8%，PDD Partnership 持有6.5%。2024年股权激励费用达98.8亿元，持续产生新增流通股。ADS 转让还可能因存托机构关闭登记簿而受到临时限制。',
            quote: 'Sales of substantial amounts of our ADSs in the public market or the perception that these sales could occur, could adversely affect the market price of our ADSs and could materially impair our ability to raise capital through equity offerings in the future.',
            quotePage: '详述 pp.63, 66',
            retrospect: '2025年12月 US$7.39 亿可转债到期，若持有人选择转股将增加流通 ADS 数量。2024年股权激励费用达 98.8 亿元（+39.6% YoY），稀释压力持续。黄峥已转让所有 Class B 超级投票权，但大宗持股集中度仍高',
            retroLinks: [
              { label: 'PDD 股东持股结构', url: 'https://matrixbcg.com/blogs/owners/pddholdings' },
              { label: 'PDD 投资者信息', url: 'https://investor.pddholdings.com/information-investors' },
            ],
          },
          {
            title: '不预期派发股息，投资回报完全依赖 ADS 价格上涨',
            detail: '公司计划将大部分可用资金和未来收益用于业务运营和扩张，不预期在可预见未来派发现金股利。根据开曼群岛法律，公司可从利润或股本溢价中支付股利，但不得因此导致无力偿还到期债务。即使董事会决定派息，时间、金额和形式也取决于经营业绩、现金流、资本需求、子公司分配及其他因素。投资者的回报完全依赖 ADS 价格上涨。',
            quote: 'We currently intend to retain most, if not all, of our available funds and any future earnings to fund the development and growth of our business. As a result, we do not expect to pay any cash dividends in the foreseeable future.',
            quotePage: '详述 p.63',
          },
          {
            title: '反收购条款和开曼群岛法律可能限制股东权利保护',
            detail: '公司章程赋予董事会无需股东进一步批准即可发行优先股的权力，优先股的各项权利可能优于普通股，可能被用于延迟或阻止控制权变更。作为开曼群岛注册公司，股东权利和董事信义义务不如美国部分州（如特拉华州）明确。开曼群岛公司的股东通常无权查阅公司记录。此外，作为外国私人发行人，公司可采用开曼群岛公司治理惯例替代纳斯达克标准，例如无需独立董事占多数、无需股东批准重大股权激励计划修改。',
            quote: 'Our board of directors has the authority, without further action by our shareholders, to issue preferred shares in one or more series... Preferred shares could be issued quickly with terms calculated to delay or prevent a change in control of our company.',
            quotePage: '详述 pp.63-66',
          },
          {
            title: 'ADS 持有人投票权受限，判决执行和陪审团审判面临障碍',
            detail: 'ADS 持有人不享有与普通股股东相同的权利，不能直接出席股东大会或投票，只能通过存托机构间接行使投票权。若未及时发出投票指示，存托机构可将投票权委托给公司指定人员。存托协议规定纽约联邦或州法院拥有专属管辖权，ADS 持有人在最大法律允许范围内放弃陪审团审判权。公司为开曼注册、运营在中国，大部分董事和高管为非美国居民，美国法院判决可能无法在开曼或中国得到承认和执行。',
            quote: 'The deposit agreements governing the ADSs... provide that... to the fullest extent permitted by law, ADS holders waive the right to a jury trial of any claim they may have against us or the depositary.',
            quotePage: '详述 pp.64-65',
          },
          {
            title: '可能被认定为 PFIC，美国投资者面临不利税务后果',
            detail: '若公司在任何纳税年度被认定为"被动外国投资公司"（PFIC），即75%以上总收入为被动收入或50%以上资产产生被动收入，美国投资者将面临不利税务后果。公司认为2024财年不构成PFIC，但未来年度的认定取决于收入性质、资产构成和 ADS 市场价格波动等因素，存在不确定性。',
            quote: 'We will be a PFIC, if, in any particular taxable year, either (a) 75% or more of our gross income for such year consists of certain types of "passive" income or (b) 50% or more of the value of our assets... during such year produce or are held for the production of passive income.',
            quotePage: '详述 pp.66-67',
          },
        ]}
      />
      </div>

    </div>
  )
}
