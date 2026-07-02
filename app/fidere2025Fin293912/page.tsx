"use client"

import {
  Shield,
  CheckCircle2,
  Lock,
  Server,
  FileCheck,
  AlertTriangle,
  Building2,
  Calendar,
  FileText,
  ShieldCheck,
  Database,
  Key,
  Activity,
  Globe,
  QrCode,
  MapPin,
  Hash,
  Award,
} from "lucide-react"

export default function CyberSecurityReportPage() {
  const assessmentAreas = [
    {
      icon: Server,
      title: "System Architecture",
      description: "Infrastructure security and network architecture review",
      status: "Passed",
      details:
        "Comprehensive review of system architecture revealed well-structured infrastructure with appropriate security boundaries and network segmentation.",
    },
    {
      icon: Lock,
      title: "Data Protection",
      description: "Encryption mechanisms and data security controls",
      status: "Passed",
      details:
        "Data-at-rest and data-in-transit encryption protocols are properly implemented using industry-standard cryptographic algorithms.",
    },
    {
      icon: Key,
      title: "Access Control",
      description: "Identity management and authentication systems",
      status: "Passed",
      details:
        "Multi-factor authentication is enforced for all critical systems. Role-based access control is properly configured with the principle of least privilege.",
    },
    {
      icon: Activity,
      title: "Monitoring & Logging",
      description: "Security monitoring and incident response procedures",
      status: "Passed",
      details:
        "Continuous monitoring systems are in place with real-time alerting capabilities. Log retention policies meet regulatory requirements.",
    },
    {
      icon: Globe,
      title: "Third-Party Security",
      description: "Vendor risk management and external dependencies",
      status: "Passed",
      details:
        "Third-party vendors are subject to security assessments. API integrations are secured with proper authentication and rate limiting.",
    },
    {
      icon: Database,
      title: "Digital Asset Security",
      description: "Wallet infrastructure and blockchain monitoring",
      status: "Passed",
      details:
        "MPC-based wallet architecture implemented via Safeheron. AML/sanctions monitoring via SlowMist integration.",
    },
  ]

  const securityMetrics = [
    { label: "Overall Security Score", value: "A+", color: "text-green-400" },
    { label: "Vulnerabilities Found", value: "0", color: "text-cyan-400" },
    { label: "Controls Assessed", value: "47", color: "text-cyan-400" },
    { label: "Compliance Rate", value: "100%", color: "text-green-400" },
  ]

  const keyFindings = [
    "MPC-based wallet architecture effectively eliminates single private key risk exposure",
    "Wallet access rights are properly segregated with strict internal controls",
    "Blockchain transactions and addresses are actively monitored for AML and sanctions compliance",
    "Information security governance policies are comprehensive and regularly updated",
    "Incident handling procedures are well-documented and tested",
    "Staff security awareness training is conducted on a regular basis",
  ]

  const companyProfile = {
    companyName: "FIDERE TRUST LIMITED",
    registryNumber: "78499728",
    businessRegNumber: "78499728-000",
    address: "Room 13, Unit A2, Kaiser Estate Phase One, 41 Man Yue Street, Hung Hom, Kowloon, Hong Kong",
    tcspLicence: "TC010497",
    tcspPeriod: "22 September 2025 TO 21 September 2028",
    reviewPeriod: "22 July 2025 TO 31 December 2025",
  }

  return (
    <div className="min-h-screen bg-[#0a0f1a] text-foreground" data-report>
      {/* Header */}
      <header className="border-b border-cyan-500/20 bg-[#0a0f1a]/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="h-8 w-8 text-cyan-400" />
            <span className="text-xl font-bold tracking-tight">APEXIS</span>
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <FileCheck className="h-4 w-4 text-cyan-400" />
            <span>Official Assessment Report</span>
          </div>
        </div>
      </header>

      {/* Report Content */}
      <div>
        {/* Hero Section */}
        <section className="relative py-16 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent" />
          <div className="absolute top-20 left-1/4 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl" />

          <div className="container mx-auto px-4 relative">
            <div className="max-w-4xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-sm mb-6">
                <ShieldCheck className="h-4 w-4" />
                Independent Security Assessment
              </div>

              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Cyber Security Assessment
                <span className="text-cyan-400"> Report</span>
              </h1>

              <p className="text-xl text-muted-foreground mb-8">
                Comprehensive security evaluation and risk assessment
              </p>

              {/* Report Meta Info */}
              <div className="flex flex-wrap justify-center gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-cyan-400" />
                  <span className="text-muted-foreground">Assessed Entity:</span>
                  <span className="font-semibold">Fidere Trust Limited</span>
                </div>
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-cyan-400" />
                  <span className="text-muted-foreground">Issued By:</span>
                  <span className="font-semibold">APEXIS PTE. LTD.</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-cyan-400" />
                  <span className="text-muted-foreground">Version:</span>
                  <span className="font-semibold">1.0</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Company Profile Section */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-8 text-center">
                Company <span className="text-cyan-400">Profile</span>
              </h2>

              <div className="bg-[#111827] border border-cyan-500/20 rounded-xl p-8 relative overflow-hidden">
                {/* Watermark */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-5">
                  <span className="text-6xl md:text-8xl font-bold text-cyan-400 rotate-[-30deg] whitespace-nowrap">
                    FIDERE TRUST LIMITED
                  </span>
                </div>

                <div className="grid md:grid-cols-2 gap-6 relative z-10">
                  {/* Company Name */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-cyan-400">
                      <Building2 className="h-4 w-4" />
                      <span>Company Name</span>
                    </div>
                    <div className="text-lg font-semibold">{companyProfile.companyName}</div>
                  </div>

                  {/* Company Registry Number */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-cyan-400">
                      <Hash className="h-4 w-4" />
                      <span>Company Registry Number</span>
                    </div>
                    <div className="text-lg font-semibold">{companyProfile.registryNumber}</div>
                  </div>

                  {/* Business Registration Number */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-cyan-400">
                      <FileText className="h-4 w-4" />
                      <span>Business Registration Number</span>
                    </div>
                    <div className="text-lg font-semibold">{companyProfile.businessRegNumber}</div>
                  </div>

                  {/* TCSP Licence Number */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-cyan-400">
                      <Award className="h-4 w-4" />
                      <span>TCSP Licence Number</span>
                    </div>
                    <div className="text-lg font-semibold">{companyProfile.tcspLicence}</div>
                  </div>

                  {/* Main Office Address - Full Width */}
                  <div className="space-y-2 md:col-span-2">
                    <div className="flex items-center gap-2 text-sm text-cyan-400">
                      <MapPin className="h-4 w-4" />
                      <span>Main Office Address</span>
                    </div>
                    <div className="text-lg font-semibold">{companyProfile.address}</div>
                  </div>

                  {/* TCSP Licence Period */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-cyan-400">
                      <Calendar className="h-4 w-4" />
                      <span>TCSP Licence Period</span>
                    </div>
                    <div className="text-lg font-semibold text-green-400">{companyProfile.tcspPeriod}</div>
                  </div>

                  {/* Independent Review Period */}
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-cyan-400">
                      <Calendar className="h-4 w-4" />
                      <span>Independent Review Period</span>
                    </div>
                    <div className="text-lg font-semibold text-green-400">{companyProfile.reviewPeriod}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Independence Statement */}
        <section className="py-8">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="bg-gradient-to-r from-cyan-500/10 to-emerald-500/10 border border-cyan-500/30 rounded-xl p-6">
                <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
                  <Shield className="h-5 w-5 text-cyan-400" />
                  Independence Statement
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  APEXIS PTE. LTD. confirms that it has no shareholding, beneficial ownership, common UBO, management
                  control, or other material relationship with Fidere Trust Limited. This assessment was conducted
                  independently and objectively, and the conclusions expressed herein are based solely on the scope of
                  review performed and information provided during the assessment period.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Security Score */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {securityMetrics.map((metric, index) => (
                  <div
                    key={index}
                    className="bg-[#111827] border border-cyan-500/20 rounded-xl p-6 text-center hover:border-cyan-500/40 transition-colors"
                  >
                    <div className={`text-3xl md:text-4xl font-bold mb-2 ${metric.color}`}>{metric.value}</div>
                    <div className="text-sm text-muted-foreground">{metric.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Assessment Scope */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-8 text-center">
                Scope of <span className="text-cyan-400">Assessment</span>
              </h2>

              <div className="grid md:grid-cols-2 gap-4">
                {assessmentAreas.map((area, index) => (
                  <div
                    key={index}
                    className="bg-[#111827] border border-cyan-500/20 rounded-xl p-6 hover:border-cyan-500/40 transition-all group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="p-3 rounded-lg bg-cyan-500/10 text-cyan-400 group-hover:bg-cyan-500/20 transition-colors">
                        <area.icon className="h-6 w-6" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h3 className="font-semibold">{area.title}</h3>
                          <span className="flex items-center gap-1 text-xs text-green-400 bg-green-400/10 px-2 py-1 rounded-full">
                            <CheckCircle2 className="h-3 w-3" />
                            {area.status}
                          </span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">{area.description}</p>
                        <p className="text-xs text-muted-foreground/80 leading-relaxed">{area.details}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Key Findings */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-8 text-center">
                Key <span className="text-cyan-400">Findings</span>
              </h2>

              <div className="bg-[#111827] border border-cyan-500/20 rounded-xl p-8">
                <div className="space-y-4">
                  {keyFindings.map((finding, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="h-5 w-5 text-green-400 mt-0.5 shrink-0" />
                      <p className="text-muted-foreground">{finding}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Conclusion */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-2xl font-bold mb-8 text-center">
                Assessment <span className="text-cyan-400">Conclusion</span>
              </h2>

              <div className="bg-gradient-to-r from-green-500/10 to-cyan-500/10 border border-green-500/30 rounded-xl p-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-green-500/20">
                    <ShieldCheck className="h-8 w-8 text-green-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-green-400 mb-4">Security Controls: SATISFACTORY</h3>
                    <p className="text-muted-foreground leading-relaxed mb-4">
                      Based on the procedures performed, APEXIS PTE. LTD. is of the opinion that the cyber security
                      controls and technology risk management framework implemented by Fidere Trust Limited are
                      <strong className="text-foreground"> appropriate and proportionate</strong> to its current
                      business activities.
                    </p>
                    <p className="text-muted-foreground leading-relaxed">
                      <strong className="text-foreground">No material high-risk cyber security deficiencies</strong>{" "}
                      were identified that would reasonably be expected to adversely impact client data security, asset
                      integrity, or system availability.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Limitations */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="bg-[#111827] border border-yellow-500/20 rounded-xl p-6">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-yellow-500 mt-0.5 shrink-0" />
                  <div>
                    <h3 className="font-semibold text-yellow-500 mb-2">Limitations</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      This assessment does not constitute a statutory audit, certification, or regulatory assurance
                      engagement. It is based on information provided by the assessed entity and observations made
                      during the review period.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Signature Section */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="bg-[#111827] border border-cyan-500/20 rounded-xl p-8">
                <h3 className="text-lg font-semibold mb-6">For and on behalf of APEXIS PTE. LTD.</h3>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <div>
                      <span className="text-sm text-muted-foreground">Name:</span>
                      <div className="border-b border-cyan-500/30 pb-1 mt-1 font-medium">Huang Yong</div>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Title:</span>
                      <div className="border-b border-cyan-500/30 pb-1 mt-1 font-medium">
                        Director of Security Assessment
                      </div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <span className="text-sm text-muted-foreground">Signature:</span>
                      <div className="border-b border-cyan-500/30 pb-1 mt-1 h-16 flex items-center">
                        <svg
                          viewBox="0 0 200 60"
                          className="h-14 w-auto"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M10 45 Q15 20, 25 25 Q30 28, 28 35 Q26 42, 30 45 M30 20 L30 45 M35 30 Q45 25, 50 35 Q52 42, 48 45 M55 25 L55 45 M55 35 L65 35 M70 25 Q80 20, 85 30 Q88 38, 82 45 Q76 48, 72 42"
                            stroke="url(#signatureGradient)"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            fill="none"
                            className="animate-draw-signature"
                          />
                          <path
                            d="M100 45 L105 25 Q110 35, 115 25 L120 45 M130 25 Q140 22, 145 32 Q148 42, 140 48 Q132 50, 130 42 M155 25 L155 45 M155 25 Q165 22, 170 30 Q172 38, 168 45 M180 25 Q188 20, 192 30 Q194 38, 188 45 Q182 48, 180 42"
                            stroke="url(#signatureGradient)"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            fill="none"
                            className="animate-draw-signature"
                            style={{ animationDelay: "0.5s" }}
                          />
                          <defs>
                            <linearGradient id="signatureGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                              <stop offset="0%" stopColor="#22d3ee" />
                              <stop offset="50%" stopColor="#06b6d4" />
                              <stop offset="100%" stopColor="#0891b2" />
                            </linearGradient>
                          </defs>
                        </svg>
                      </div>
                    </div>
                    <div>
                      <span className="text-sm text-muted-foreground">Date:</span>
                      <div className="border-b border-cyan-500/30 pb-1 mt-1 font-medium">
                        {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* QR Code Section */}
        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <div className="bg-[#111827] border border-cyan-500/20 rounded-xl p-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                  <div className="text-center md:text-left">
                    <div className="flex items-center gap-2 mb-4">
                      <QrCode className="h-6 w-6 text-cyan-400" />
                      <h3 className="text-lg font-semibold">Verify This Report</h3>
                    </div>
                    <p className="text-muted-foreground mb-4 max-w-md">
                      Scan the QR code to verify the authenticity of this report or share it with authorized parties.
                    </p>
                    <p className="text-sm text-cyan-400 font-mono">apexis.me/fidere2025Fin293912</p>
                  </div>

                  {/* QR Code */}
                  <div className="relative">
                    <div className="rounded-xl overflow-hidden bg-white p-2">
                      <img
                        src="/images/qr-code.png"
                        alt="QR Code for report verification"
                        className="w-48 h-48 object-contain"
                      />
                    </div>
                    <div className="absolute inset-0 rounded-xl border-2 border-cyan-400/30 pointer-events-none" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Footer */}
      <footer className="border-t border-cyan-500/20 py-8 mt-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-2 mb-4">
              <Shield className="h-6 w-6 text-cyan-400" />
              <span className="font-bold">APEXIS PTE. LTD.</span>
            </div>
            <p className="text-sm text-muted-foreground mb-2">
              1 North Bridge Road, #07-08, High Street Centre, Singapore
            </p>
            <p className="text-sm text-muted-foreground">info@apexis.me</p>
            <p className="text-xs text-muted-foreground/60 mt-6">
              This document is confidential and intended for the recipient only.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
