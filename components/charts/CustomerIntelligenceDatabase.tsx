'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp } from 'lucide-react'
import {
  CUSTOMER_DATABASE_TITLE,
  CUSTOMER_DATABASE_SUBTITLE,
  droneBatteryCustomersPremium,
  type DroneBatteryCustomerPremium
} from '@/lib/drone-battery-customer-data'

interface TableSection {
  label: string
  headerClass: string
  subHeaderClass: string
  columns: { key: keyof DroneBatteryCustomerPremium; label: string; minW?: string }[]
}

const PROP1_SECTIONS: TableSection[] = [
  {
    label: 'Customer Information',
    headerClass: 'bg-[#E8C4A0]',
    subHeaderClass: 'bg-[#FFF8DC]',
    columns: [
      { key: 'customerOrCompanyName', label: 'Customer or Company Name', minW: 'min-w-[180px]' },
      { key: 'businessOverview', label: 'Business Overview', minW: 'min-w-[220px]' },
      { key: 'droneBatteryBuyerType', label: 'Drone Battery Buyer Type or Industry Vertical', minW: 'min-w-[180px]' },
      { key: 'droneBatteryApplication', label: 'Drone Battery Application or Product Focus', minW: 'min-w-[200px]' },
      { key: 'annualRevenueOrBudget', label: 'Annual Revenue US$ Million or Budget', minW: 'min-w-[140px]' },
      { key: 'sizeOrScale', label: 'Size or Scale', minW: 'min-w-[150px]' }
    ]
  },
  {
    label: 'Contact Details',
    headerClass: 'bg-[#87CEEB]',
    subHeaderClass: 'bg-[#B0E0E6]',
    columns: [
      { key: 'keyPerson', label: 'Key Person', minW: 'min-w-[130px]' },
      { key: 'roleOrDesignation', label: 'Role or Designation', minW: 'min-w-[150px]' },
      { key: 'email', label: 'Email', minW: 'min-w-[160px]' },
      { key: 'phoneOrWhatsApp', label: 'Phone or WhatsApp', minW: 'min-w-[140px]' },
      { key: 'linkedIn', label: 'LinkedIn', minW: 'min-w-[150px]' },
      { key: 'website', label: 'Website', minW: 'min-w-[130px]' }
    ]
  }
]

const PROP2_SECTIONS: TableSection[] = [
  ...PROP1_SECTIONS,
  {
    label: 'Drone Battery Buy Drivers',
    headerClass: 'bg-[#87CEEB]',
    subHeaderClass: 'bg-[#B0E0E6]',
    columns: [
      { key: 'droneBatteryBuyCriteria', label: 'Drone Battery Buy Criteria', minW: 'min-w-[200px]' },
      { key: 'flightTimePayloadPainPoints', label: 'Flight-Time and Payload Pain Points', minW: 'min-w-[200px]' },
      { key: 'batterySafetyTransportIssues', label: 'Battery Safety and Transport Issues', minW: 'min-w-[200px]' },
      { key: 'smartBatteryMaturity', label: 'Smart Battery Maturity', minW: 'min-w-[160px]' },
      { key: 'deliveryOrAftermarketRequirement', label: 'Delivery or Aftermarket Requirement', minW: 'min-w-[200px]' },
      { key: 'batteryPerformanceExpectation', label: 'Battery Performance Expectation', minW: 'min-w-[200px]' },
      { key: 'benchmarkSummary', label: 'Benchmark Summary', minW: 'min-w-[180px]' }
    ]
  }
]

const PROP3_SECTIONS: TableSection[] = [
  ...PROP1_SECTIONS,
  {
    label: 'Drone Battery Buy Drivers',
    headerClass: 'bg-[#87CEEB]',
    subHeaderClass: 'bg-[#B0E0E6]',
    columns: [
      { key: 'droneBatteryBuyCriteria', label: 'Drone Battery Buy Criteria', minW: 'min-w-[180px]' },
      { key: 'flightTimePayloadPainPoints', label: 'Flight-Time and Payload Pain Points', minW: 'min-w-[180px]' },
      { key: 'batterySafetyTransportIssues', label: 'Battery Safety and Transport Issues', minW: 'min-w-[180px]' },
      { key: 'smartBatteryMaturity', label: 'Smart Battery Maturity', minW: 'min-w-[150px]' }
    ]
  },
  {
    label: 'Procurement Behaviour Metrics',
    headerClass: 'bg-[#9370DB]',
    subHeaderClass: 'bg-[#DDA0DD]',
    columns: [
      { key: 'batteryBuyTriggers', label: 'Battery Buy Triggers', minW: 'min-w-[180px]' },
      { key: 'budgetOwner', label: 'Budget Owner', minW: 'min-w-[160px]' },
      { key: 'procurementModel', label: 'Procurement Model', minW: 'min-w-[180px]' },
      { key: 'vendorSelectionCriteria', label: 'Vendor Selection Criteria', minW: 'min-w-[180px]' }
    ]
  },
  {
    label: 'Drone Battery Solution Requirement',
    headerClass: 'bg-[#D4A574]',
    subHeaderClass: 'bg-[#DEB887]',
    columns: [
      { key: 'preferredEngagement', label: 'Preferred Engagement', minW: 'min-w-[180px]' },
      { key: 'preferredBatteryServiceOrContract', label: 'Preferred Battery Service or Contract', minW: 'min-w-[200px]' },
      { key: 'preferredBatterySolutionType', label: 'Preferred Battery Solution Type', minW: 'min-w-[180px]' },
      { key: 'integrationTechnicalOrServiceRequirement', label: 'Integration, Technical, or Service Requirement', minW: 'min-w-[220px]' }
    ]
  },
  {
    label: 'CMI Insights on Customer Benchmarking Summary (Potential Customers)',
    headerClass: 'bg-[#87CEEB]',
    subHeaderClass: 'bg-[#B0E0E6]',
    columns: [
      { key: 'deliveryOrAftermarketRequirement', label: 'Delivery or Aftermarket Requirement', minW: 'min-w-[200px]' },
      { key: 'batteryPerformanceExpectation', label: 'Battery Performance Expectation', minW: 'min-w-[200px]' },
      { key: 'benchmarkSummary', label: 'Benchmark Summary', minW: 'min-w-[180px]' }
    ]
  }
]

function CellValue({ keyName, value }: { keyName: keyof DroneBatteryCustomerPremium; value: string }) {
  if (keyName === 'email' && value) {
    return (
      <a href={`mailto:${value}`} className="text-blue-600 hover:underline">
        {value}
      </a>
    )
  }
  if ((keyName === 'linkedIn' || keyName === 'website') && value) {
    const href = value.startsWith('http') ? value : `https://${value}`
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
        {value}
      </a>
    )
  }
  return <>{value}</>
}

function PropositionTable({ sections }: { sections: TableSection[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full border-collapse">
        <thead>
          <tr>
            <th
              rowSpan={2}
              className="bg-[#FFF8DC] border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black min-w-[60px] align-middle"
            >
              S.No.
            </th>
            {sections.map((section) => (
              <th
                key={section.label}
                colSpan={section.columns.length}
                className={`${section.headerClass} border border-gray-300 px-3 py-2 text-center text-sm font-semibold text-black`}
              >
                {section.label}
              </th>
            ))}
          </tr>
          <tr>
            {sections.flatMap((section) =>
              section.columns.map((col) => (
                <th
                  key={col.key}
                  className={`${section.subHeaderClass} border border-gray-300 px-3 py-2 text-left text-xs font-semibold text-black ${col.minW || ''}`}
                >
                  {col.label}
                </th>
              ))
            )}
          </tr>
        </thead>
        <tbody>
          {droneBatteryCustomersPremium.map((customer, index) => (
            <tr key={customer.sNo} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
              <td className="border border-gray-300 px-3 py-2 text-sm text-black text-center">
                {customer.sNo}
              </td>
              {sections.flatMap((section) =>
                section.columns.map((col) => (
                  <td
                    key={col.key}
                    className="border border-gray-300 px-3 py-2 text-sm text-black align-top"
                  >
                    <CellValue keyName={col.key} value={String(customer[col.key])} />
                  </td>
                ))
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

interface PrepositionProps {
  title: string
  isOpen: boolean
  onToggle: () => void
  children: React.ReactNode
}

function Preposition({ title, isOpen, onToggle, children }: PrepositionProps) {
  return (
    <div className="border border-gray-200 rounded-lg mb-4">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between px-6 py-4 bg-white hover:bg-gray-50 rounded-lg transition-colors"
      >
        <span className="text-lg font-semibold text-black">{title}</span>
        {isOpen ? (
          <ChevronUp className="h-5 w-5 text-gray-500" />
        ) : (
          <ChevronDown className="h-5 w-5 text-gray-500" />
        )}
      </button>
      {isOpen && (
        <div className="px-2 pb-4 bg-white rounded-b-lg">
          {children}
        </div>
      )}
    </div>
  )
}

interface CustomerIntelligenceDatabaseProps {
  title?: string
  height?: number
}

export default function CustomerIntelligenceDatabase({ title }: CustomerIntelligenceDatabaseProps) {
  const [openPreposition, setOpenPreposition] = useState<number | null>(1)

  const togglePreposition = (num: number) => {
    setOpenPreposition(openPreposition === num ? null : num)
  }

  return (
    <div className="w-full">
      {title && <h2 className="text-xl font-bold text-black mb-4">{title}</h2>}

      <div className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200">
        <h3 className="text-base font-bold text-black">{CUSTOMER_DATABASE_TITLE}</h3>
        <p className="text-sm text-gray-700 mt-2 leading-relaxed">{CUSTOMER_DATABASE_SUBTITLE}</p>
      </div>

      <Preposition
        title="Proposition 1 - Basic"
        isOpen={openPreposition === 1}
        onToggle={() => togglePreposition(1)}
      >
        <PropositionTable sections={PROP1_SECTIONS} />
      </Preposition>

      <Preposition
        title="Proposition 2 - Advance"
        isOpen={openPreposition === 2}
        onToggle={() => togglePreposition(2)}
      >
        <PropositionTable sections={PROP2_SECTIONS} />
      </Preposition>

      <Preposition
        title="Proposition 3 - Premium"
        isOpen={openPreposition === 3}
        onToggle={() => togglePreposition(3)}
      >
        <PropositionTable sections={PROP3_SECTIONS} />
      </Preposition>
    </div>
  )
}
