'use client'

import { FileText, ExternalLink } from 'lucide-react'

export default function AnnualReportPage() {
  return (
    <div className="p-8">
      {/* 页眉 */}
      <div className="flex items-center gap-3 mb-8">
        <div className="w-10 h-10 bg-pdd-light rounded-lg flex items-center justify-center">
          <FileText className="w-5 h-5 text-pdd-accent" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-pdd-navy">年报原文</h1>
          <p className="text-sm text-pdd-muted">PDD Holdings 2024 年度报告 (20-F)，共 180 页</p>
        </div>
      </div>

      {/* PDF 嵌入 */}
      <div className="bg-white rounded-xl border border-pdd-border p-5 mb-6">
        <iframe
          src="/pdd2024ar.pdf"
          className="w-full rounded-lg border border-pdd-border"
          style={{ height: 'calc(100vh - 200px)' }}
          title="PDD Holdings 2024 Annual Report (20-F)"
        />
      </div>

      {/* SEC EDGAR 链接 */}
      <div className="bg-white rounded-xl border border-pdd-border p-5">
        <div className="flex items-center gap-2">
          <ExternalLink className="w-4 h-4 text-pdd-muted" />
          <span className="text-sm text-pdd-navy">
            SEC EDGAR 原文：本报告来源于 SEC EDGAR 系统中 PDD Holdings Inc. 提交的 20-F 年度报告。
          </span>
        </div>
        <p className="text-xs text-pdd-muted mt-2">
          请确保 PDF 文件已放置于 public/pdd2024ar.pdf 路径下。如文件尚未就位，PDF 预览将无法显示。
        </p>
      </div>
    </div>
  )
}
