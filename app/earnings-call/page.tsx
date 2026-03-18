'use client'

import { useState, type ReactNode } from 'react'
import { Mic, ExternalLink } from 'lucide-react'

const quarters = ['Q1', 'Q2', 'Q3', 'Q4'] as const
type Quarter = typeof quarters[number]

interface EarningsData {
  date: string
  link: string
  content: ReactNode
}

function Q1Content() {
  return (
    <div className="space-y-6">
      {/* 管理层发言 */}
      <div>
        <h4 className="text-sm font-semibold text-pdd-navy mb-2">管理层发言要点</h4>
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <p>
            <span className="font-medium text-pdd-navy">陈磊（董事长兼联席CEO）</span>强调 2023 年是公司"高质量发展"战略的起始年。
            他表示"我们的业务不遵循线性路径，收益几乎肯定会波动"，建议股东不要仅基于几个季度的结果评估公司表现。
          </p>
          <p>公司三大战略支柱：<span className="font-medium text-pdd-navy">支持高质量消费</span>、<span className="font-medium text-pdd-navy">拓展高质量供应</span>、<span className="font-medium text-pdd-navy">推进高质量生态系统</span>。</p>
          <p>
            <span className="font-medium text-pdd-navy">赵佳臻（执行董事兼联席CEO）</span>补充，公司通过"十亿补贴计划"、消费品交易服务和农产品直播等措施释放消费潜力。
          </p>
        </div>
      </div>

      {/* 核心财务数据 */}
      <div>
        <h4 className="text-sm font-semibold text-pdd-navy mb-2">核心财务数据</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-pdd-border">
                <th className="text-left py-2 px-3 text-pdd-muted font-medium">指标</th>
                <th className="text-right py-2 px-3 text-pdd-muted font-medium">Q1 2024</th>
                <th className="text-right py-2 px-3 text-pdd-muted font-medium">Q1 2023</th>
                <th className="text-right py-2 px-3 text-pdd-muted font-medium">YoY</th>
              </tr>
            </thead>
            <tbody>
              {[
                { label: '总营收', q1: 'RMB 868亿', q0: 'RMB 376亿', yoy: '+131%' },
                { label: '在线营销服务', q1: 'RMB 425亿', q0: 'RMB 273亿', yoy: '+56%' },
                { label: '交易服务', q1: 'RMB 444亿', q0: 'RMB 103亿', yoy: '+327%' },
                { label: '非GAAP净利润', q1: 'RMB 306亿', q0: 'RMB 101亿', yoy: '+203%' },
                { label: '非GAAP摊薄EPS', q1: 'RMB 20.72', q0: 'RMB 6.92', yoy: '+199%' },
                { label: '销售费率', q1: '26%', q0: '42%', yoy: '-16pp' },
              ].map((r) => (
                <tr key={r.label} className="border-b border-pdd-border/50">
                  <td className="py-2 px-3 text-pdd-navy">{r.label}</td>
                  <td className="py-2 px-3 text-right text-pdd-navy font-medium">{r.q1}</td>
                  <td className="py-2 px-3 text-right text-pdd-muted">{r.q0}</td>
                  <td className="py-2 px-3 text-right text-pdd-green font-medium">{r.yoy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Q&A 要点 */}
      <div>
        <h4 className="text-sm font-semibold text-pdd-navy mb-2">Q&A 环节要点</h4>
        <div className="space-y-3">
          {[
            {
              q: '竞争格局',
              who: '花旗 Alicia Yap',
              a: '陈磊表示"我们的生存取决于为用户创造的价值"。公司在降低成本、丰富选品和提升服务体验等方面继续投资，应对竞争加剧。',
            },
            {
              q: '合规投入',
              who: '—',
              a: '公司将合规能力视为高质量发展战略的核心，已建立专门团队研究各市场监管框架，涵盖平台数据保护和商户产品合规两方面。',
            },
            {
              q: '增长潜力',
              who: 'CICC 杨白',
              a: '财务VP刘珺指出，在线零售渗透率仍有巨大提升空间，公司致力于与商户共同成长，"价值创造最终将反映在财务结果中"。',
            },
            {
              q: '全球业务展望',
              who: '—',
              a: '陈磊表示全球业务仍处探索阶段，未来五年将重点加强供应链、服务和合规能力，"我们为长期而来，不被短期结果所困扰"。',
            },
          ].map((item) => (
            <div key={item.q} className="bg-pdd-light rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-semibold text-pdd-navy">{item.q}</span>
                {item.who !== '—' && <span className="text-[10px] text-pdd-muted">· {item.who}</span>}
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 其他亮点 */}
      <div>
        <h4 className="text-sm font-semibold text-pdd-navy mb-2">其他亮点</h4>
        <ul className="space-y-1">
          {[
            '农业投资：启动第四届智慧农业竞赛，与 1,000 多个农业产区合作',
            '社会责任：支持"回家的钥匙"活动，举办第七届多多阅读月',
            '用户规模：消费品交易服务已服务超 1,000 万用户',
          ].map((item) => (
            <li key={item} className="text-sm text-slate-600 flex items-start gap-1.5">
              <span className="text-pdd-accent mt-0.5">•</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Q2Content() {
  return (
    <div className="space-y-6">
      {/* 管理层发言 */}
      <div>
        <h4 className="text-sm font-semibold text-pdd-navy mb-2">管理层发言要点</h4>
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <p>
            <span className="font-medium text-pdd-navy">陈磊（董事长兼联席CEO）</span>明确表示"过去几个季度的利润增长不应作为长期指引"，
            是投入周期与财报周期不同步的结果。强调<span className="font-medium text-pdd-navy">"整体利润逐渐下降的大方向是不可避免的"</span>，
            公司已做好牺牲短期利润、长期投入的准备。
          </p>
          <p>
            商家生态方面，宣布将大幅降低优质商家交易手续费，预计<span className="font-medium text-pdd-navy">第一年减免 100 亿元</span>，
            从 Q3 开始加大投入力度。国际业务面临"更严峻、加速变化的国际环境"，收入逐渐放缓将是必然结果。
          </p>
          <p>
            <span className="font-medium text-pdd-navy">赵佳臻（执行董事兼联席CEO）</span>坦言"拼多多高收入的增长是不可持续的"，
            强调"双管齐下"策略：大力扶持优质商家，同时坚决淘汰低质量商家。百亿补贴商家同比增长超 90%，农产品商家同比增长 83%。
          </p>
        </div>
      </div>

      {/* 核心财务数据 */}
      <div>
        <h4 className="text-sm font-semibold text-pdd-navy mb-2">核心财务数据</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-pdd-border">
                <th className="text-left py-2 px-3 text-pdd-muted font-medium">指标</th>
                <th className="text-right py-2 px-3 text-pdd-muted font-medium">Q2 2024</th>
                <th className="text-right py-2 px-3 text-pdd-muted font-medium">Q2 2023</th>
                <th className="text-right py-2 px-3 text-pdd-muted font-medium">YoY</th>
              </tr>
            </thead>
            <tbody>
              {[
                { label: '总营收', q1: 'RMB 971亿', q0: 'RMB 523亿', yoy: '+86%' },
                { label: '在线营销服务', q1: 'RMB 491亿', q0: 'RMB 379亿', yoy: '+29%' },
                { label: '交易服务', q1: 'RMB 479亿', q0: 'RMB 143亿', yoy: '+234%' },
                { label: '非GAAP净利润', q1: 'RMB 344亿', q0: 'RMB 153亿', yoy: '+125%' },
                { label: '非GAAP摊薄EPS', q1: 'RMB 23.24', q0: 'RMB 10.47', yoy: '+122%' },
                { label: '销售费率', q1: '26%', q0: '32%', yoy: '-6pp' },
              ].map((r) => (
                <tr key={r.label} className="border-b border-pdd-border/50">
                  <td className="py-2 px-3 text-pdd-navy">{r.label}</td>
                  <td className="py-2 px-3 text-right text-pdd-navy font-medium">{r.q1}</td>
                  <td className="py-2 px-3 text-right text-pdd-muted">{r.q0}</td>
                  <td className="py-2 px-3 text-right text-pdd-green font-medium">{r.yoy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Q&A 要点 */}
      <div>
        <h4 className="text-sm font-semibold text-pdd-navy mb-2">Q&A 环节要点</h4>
        <div className="space-y-3">
          {[
            {
              q: '利润前景与股东回报',
              who: '—',
              a: '陈磊表示过去几个季度的利润增长是投入周期与财报周期不同步的结果，不能作为长期指引。未来12个月将加大优质商家扶持力度，短期利润会波动。关于回购分红，明确表示"当前没有必要"。',
            },
            {
              q: '商家生态建设',
              who: '—',
              a: '赵佳臻强调商家是服务消费者的重要伙伴，将通过运营和研发投入优化商家入驻流程，用技术手段严格把关商品质量，坚决淘汰低质量、作弊商家。',
            },
            {
              q: '国际业务增长放缓',
              who: 'CICC 杨柏',
              a: '陈磊表示全球业务已进入70多个市场，但外部环境变化加速、不确定性显著增加。将聚焦核心优势，把合规能力建设放在首位。',
            },
            {
              q: '行业竞争',
              who: '—',
              a: '"行业竞争是电商的主旋律"，必然导致收入增长放缓。公司要"修炼基本功"，通过供应链创新满足消费者多元化需求，扶持优质商家创新升级。',
            },
          ].map((item) => (
            <div key={item.q} className="bg-pdd-light rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-semibold text-pdd-navy">{item.q}</span>
                {item.who !== '—' && <span className="text-[10px] text-pdd-muted">· {item.who}</span>}
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 其他亮点 */}
      <div>
        <h4 className="text-sm font-semibold text-pdd-navy mb-2">其他亮点</h4>
        <ul className="space-y-1">
          {[
            '营收未达预期：Q2 营收 971 亿元 vs 市场预期 999 亿元，环比增速从 Q1 的 131% 降至 86%',
            '股价暴跌：财报发布后股价暴跌约 28%，市值单日蒸发超 550 亿美元',
            '百亿减免计划：承诺第一年减免商家交易手续费 100 亿元，将直接压缩交易服务收入增速',
            '现金储备：现金及短期投资达 2,849 亿元（约 392 亿美元）',
            '社会责任：投入近亿元启动第七次"多多读书月"活动',
          ].map((item) => (
            <li key={item} className="text-sm text-slate-600 flex items-start gap-1.5">
              <span className="text-pdd-accent mt-0.5">•</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Q3Content() {
  return (
    <div className="space-y-6">
      {/* 管理层发言 */}
      <div>
        <h4 className="text-sm font-semibold text-pdd-navy mb-2">管理层发言要点</h4>
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <p>
            <span className="font-medium text-pdd-navy">陈磊（董事长兼联席CEO）</span>继续推进"高质量发展战略"，
            推出<span className="font-medium text-pdd-navy">百亿减免计划</span>，涵盖服务费退返、保证金下调、免除物流中转费等，
            强调"短期影响不会动摇继续探索的决心"。农业方面启动了 Global AgriInno Challenge 2024。
          </p>
          <p>
            <span className="font-medium text-pdd-navy">赵佳臻（执行董事兼联席CEO）</span>详细阐述商家扶持计划，
            目标覆盖<span className="font-medium text-pdd-navy">超千万商家</span>，西部地区物流费用最高降低 70%。
            双十一期间国货品牌销售额增长超 10 倍。罕见地进行自我批评，承认"团队的逐渐老化和自身能力的不足"，
            表示"相对于同行的劣势将会在一段时间内显著存在"，"已做好打持久战的准备"。
          </p>
          <p>
            <span className="font-medium text-pdd-navy">刘珺（财务VP）</span>明确警告：
            <span className="font-medium text-pdd-navy">盈利能力从长远来看可能会波动甚至下降</span>，
            因为公司坚持对平台生态的长期投资。
          </p>
        </div>
      </div>

      {/* 核心财务数据 */}
      <div>
        <h4 className="text-sm font-semibold text-pdd-navy mb-2">核心财务数据</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-pdd-border">
                <th className="text-left py-2 px-3 text-pdd-muted font-medium">指标</th>
                <th className="text-right py-2 px-3 text-pdd-muted font-medium">Q3 2024</th>
                <th className="text-right py-2 px-3 text-pdd-muted font-medium">Q3 2023</th>
                <th className="text-right py-2 px-3 text-pdd-muted font-medium">YoY</th>
              </tr>
            </thead>
            <tbody>
              {[
                { label: '总营收', q1: 'RMB 994亿', q0: 'RMB 688亿', yoy: '+44%' },
                { label: '在线营销服务', q1: 'RMB 494亿', q0: 'RMB 397亿', yoy: '+24%' },
                { label: '交易服务', q1: 'RMB 500亿', q0: 'RMB 292亿', yoy: '+72%' },
                { label: '非GAAP净利润', q1: 'RMB 275亿', q0: 'RMB 170亿', yoy: '+61%' },
                { label: '非GAAP摊薄EPS', q1: 'RMB 18.59', q0: 'RMB 11.61', yoy: '+60%' },
                { label: '销售费率', q1: '31%', q0: '32%', yoy: '-1pp' },
              ].map((r) => (
                <tr key={r.label} className="border-b border-pdd-border/50">
                  <td className="py-2 px-3 text-pdd-navy">{r.label}</td>
                  <td className="py-2 px-3 text-right text-pdd-navy font-medium">{r.q1}</td>
                  <td className="py-2 px-3 text-right text-pdd-muted">{r.q0}</td>
                  <td className="py-2 px-3 text-right text-pdd-green font-medium">{r.yoy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Q&A 要点 */}
      <div>
        <h4 className="text-sm font-semibold text-pdd-navy mb-2">Q&A 环节要点</h4>
        <div className="space-y-3">
          {[
            {
              q: '商家扶持与全球化战略',
              who: 'UBS Kenneth Spong',
              a: '管理层重申对生态建设的长期承诺，正积极与外部相关方就合规标准进行沟通，强调全球化业务不会因短期波动而动摇。',
            },
            {
              q: '盈利能力与合规',
              who: 'HSBC Charlene Liu',
              a: '确认盈利压力在预期之内，已扩大合规团队，加强产品质量审核。盈利下滑是主动投入的结果，而非被动恶化。',
            },
            {
              q: '双十一与竞争格局',
              who: 'BofA Joyce Ju',
              a: '百亿活动获得"积极响应"，但承认竞争环境"非常激烈"。为维持竞争力需"付出远超同行的巨大成本"。',
            },
          ].map((item) => (
            <div key={item.q} className="bg-pdd-light rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-semibold text-pdd-navy">{item.q}</span>
                {item.who !== '—' && <span className="text-[10px] text-pdd-muted">· {item.who}</span>}
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 其他亮点 */}
      <div>
        <h4 className="text-sm font-semibold text-pdd-navy mb-2">其他亮点</h4>
        <ul className="space-y-1">
          {[
            '营收再次不及预期：实际 994 亿元 vs 预期 1,028 亿元，增速从 Q2 的 86% 进一步放缓至 44%',
            '股价暴跌超 10%：盈利能力"可能波动甚至下降"的警告是核心触发因素',
            '管理层罕见自我批评：承认团队老化和能力不足，标志从"利润优先"向"生态优先"的战略转向',
            '双十一战报：国货品牌销售额增长超 10 倍，百亿减免计划覆盖超千万商家',
            '分析师观点：摩根士丹利预计 Temu 有望 2025 年实现盈利，2030 年 GMV 可达 1,300 亿美元',
          ].map((item) => (
            <li key={item} className="text-sm text-slate-600 flex items-start gap-1.5">
              <span className="text-pdd-accent mt-0.5">•</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

function Q4Content() {
  return (
    <div className="space-y-6">
      {/* 管理层发言 */}
      <div>
        <h4 className="text-sm font-semibold text-pdd-navy mb-2">管理层发言要点</h4>
        <div className="space-y-3 text-sm text-slate-600 leading-relaxed">
          <p>
            <span className="font-medium text-pdd-navy">陈磊（董事长兼联席CEO）</span>表示过去几个季度的生态建设投入帮助平台更好应对消费变化、产业转型和行业竞争。
            2025 年将"加倍努力"推进高质量发展战略。竞争是"电商行业的常态，也是推动行业不断进步的重要动力"。
            关于 AI，公司正在组建团队，采用<span className="font-medium text-pdd-navy">"应用优先"策略</span>，聚焦搜索、定价、客服等场景。
          </p>
          <p>
            <span className="font-medium text-pdd-navy">赵佳臻（执行董事兼联席CEO）</span>指出电商行业"正在逐步向注重品质、服务、体验和创新方向转变"，
            同质化竞争导致"商家利润被不断压缩，创新动能和投入力度受到极大抑制"。
            2025 年 1 月亲自带队成立<span className="font-medium text-pdd-navy">"商家权益保护委员会"</span>，
            推出异常订单预警、低价风险预警等举措。包邮服务已扩展至近 1 亿消费者。
          </p>
          <p>
            <span className="font-medium text-pdd-navy">刘珺（财务VP）</span>表示本季度交出了"稳健的财务成绩"，
            但外部不确定性和激烈竞争影响了短期收入增长，商家扶持和平台生态投入可能造成盈利波动。
          </p>
        </div>
      </div>

      {/* 核心财务数据 */}
      <div>
        <h4 className="text-sm font-semibold text-pdd-navy mb-2">核心财务数据</h4>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b-2 border-pdd-border">
                <th className="text-left py-2 px-3 text-pdd-muted font-medium">指标</th>
                <th className="text-right py-2 px-3 text-pdd-muted font-medium">Q4 2024</th>
                <th className="text-right py-2 px-3 text-pdd-muted font-medium">Q4 2023</th>
                <th className="text-right py-2 px-3 text-pdd-muted font-medium">YoY</th>
              </tr>
            </thead>
            <tbody>
              {[
                { label: '总营收', q1: 'RMB 1,106亿', q0: 'RMB 889亿', yoy: '+24%' },
                { label: '在线营销服务', q1: 'RMB 570亿', q0: 'RMB 487亿', yoy: '+17%' },
                { label: '交易服务', q1: 'RMB 536亿', q0: 'RMB 402亿', yoy: '+33%' },
                { label: '非GAAP净利润', q1: 'RMB 299亿', q0: 'RMB 255亿', yoy: '+17%' },
                { label: '非GAAP摊薄EPS', q1: 'RMB 20.15', q0: 'RMB 17.32', yoy: '+16%' },
                { label: '销售费率', q1: '28%', q0: '30%', yoy: '-2pp' },
              ].map((r) => (
                <tr key={r.label} className="border-b border-pdd-border/50">
                  <td className="py-2 px-3 text-pdd-navy">{r.label}</td>
                  <td className="py-2 px-3 text-right text-pdd-navy font-medium">{r.q1}</td>
                  <td className="py-2 px-3 text-right text-pdd-muted">{r.q0}</td>
                  <td className="py-2 px-3 text-right text-pdd-green font-medium">{r.yoy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Q&A 要点 */}
      <div>
        <h4 className="text-sm font-semibold text-pdd-navy mb-2">Q&A 环节要点</h4>
        <div className="space-y-3">
          {[
            {
              q: '生态建设与消费端举措',
              who: 'BofA Joyce Ju',
              a: '管理层表示费用减免降低了商家成本，供应链升级推动"以品质驱动的增长"，减少同质化竞争。',
            },
            {
              q: '国内竞争与海外挑战',
              who: '花旗 Alicia Yap',
              a: '承认"外部变化"和"宏观政策变化"对全球业务的影响，但重申对"高品质产品"和合规标准的承诺，将严格遵守当地法规、因地制宜创新供应链。',
            },
            {
              q: '增速放缓与股东回报',
              who: 'UBS Kenneth Fong',
              a: '生态系统投资创造"健康的电商生态"，长期服务于股东价值和社会责任。短期财务波动不会动摇长期目标。',
            },
          ].map((item) => (
            <div key={item.q} className="bg-pdd-light rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs font-semibold text-pdd-navy">{item.q}</span>
                {item.who !== '—' && <span className="text-[10px] text-pdd-muted">· {item.who}</span>}
              </div>
              <p className="text-sm text-slate-600 leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 其他亮点 */}
      <div>
        <h4 className="text-sm font-semibold text-pdd-navy mb-2">其他亮点</h4>
        <ul className="space-y-1">
          {[
            '营收增速继续放缓：Q4 增速 24%（Q3 为 44%），为 2022 年初以来最慢',
            '营收小幅不及预期：实际 1,106 亿元 vs 预期 1,152 亿元，但 EPS 超预期（20.15 vs 19.84）',
            '全年营收 3,938 亿元（+59%），全年非GAAP净利润 1,223 亿元（+80%）',
            '现金储备：现金及短期投资达 3,316 亿元（约 454 亿美元）',
            '商家权益保护委员会：2025 年 1 月成立，推出异常订单预警、低价风险预警等',
            '外部挑战：美国国会调查、越南暂停 Temu 运营等地缘政治风险持续',
          ].map((item) => (
            <li key={item} className="text-sm text-slate-600 flex items-start gap-1.5">
              <span className="text-pdd-accent mt-0.5">•</span>
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

const earningsData: Record<Quarter, EarningsData | null> = {
  Q1: {
    date: '2024年5月22日',
    link: 'https://www.roic.ai/quote/PDD/transcripts/2024-year/1-quarter',
    content: <Q1Content />,
  },
  Q2: {
    date: '2024年8月26日',
    link: 'https://www.roic.ai/quote/PDD/transcripts/2024-year/2-quarter',
    content: <Q2Content />,
  },
  Q3: {
    date: '2024年11月21日',
    link: 'https://www.roic.ai/quote/PDD/transcripts/2024-year/3-quarter',
    content: <Q3Content />,
  },
  Q4: {
    date: '2025年3月20日',
    link: 'https://www.roic.ai/quote/PDD/transcripts/2024-year/4-quarter',
    content: <Q4Content />,
  },
}

export default function EarningsCallPage() {
  const [activeQ, setActiveQ] = useState<Quarter>('Q1')

  const data = earningsData[activeQ]

  return (
    <div className="p-8">
      {/* 页眉 */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-1">
          <Mic size={22} className="text-pdd-accent" />
          <h1 className="text-2xl font-bold text-pdd-navy">电话会议纪要</h1>
        </div>
        <p className="text-sm text-pdd-muted">PDD Holdings 2024 财年各季度财报电话会议摘要</p>
      </div>

      {/* Tab 导航 */}
      <div className="flex gap-1 bg-slate-100 rounded-lg p-1 w-fit mb-8">
        {quarters.map((q) => (
          <button
            key={q}
            onClick={() => setActiveQ(q)}
            className={`px-4 py-2 text-sm rounded-md transition-colors ${
              activeQ === q
                ? 'bg-white text-pdd-navy font-semibold shadow-sm'
                : 'text-pdd-muted hover:text-pdd-navy'
            }`}
          >
            {q}
          </button>
        ))}
      </div>

      {/* 内容区 */}
      {data ? (
        <div className="space-y-6">
          {/* 会议总结 */}
          <div className="bg-white rounded-xl border border-pdd-border p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-pdd-navy">{activeQ} 电话会议总结</h3>
                <a
                  href={data.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-sm text-pdd-accent hover:underline"
                >
                  <ExternalLink size={14} />
                  原文
                </a>
              </div>
              <span className="text-xs text-pdd-muted">{data.date}</span>
            </div>
            {data.content}
          </div>

        </div>
      ) : (
        <div className="bg-white rounded-xl border border-pdd-border p-12 text-center">
          <Mic size={32} className="text-pdd-muted/40 mx-auto mb-3" />
          <p className="text-sm text-pdd-muted">暂未添加 {activeQ} 电话会议内容</p>
          <p className="text-xs text-pdd-muted/60 mt-1">待补充会议总结和原文链接</p>
        </div>
      )}
    </div>
  )
}
