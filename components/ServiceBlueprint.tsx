import Image from 'next/image'

const schematics: Record<string, { title: string; labels: [string, string, string]; symbol: string }> = {
  'website-design': {title:'Responsive website', labels:['Discovery','Website build','Customer inquiry'], symbol:'M24 30H179V124H24ZM37 43H166M43 57H101V100H43ZM117 61H151M117 74H151M117 87H143M154 72H197V136H154ZM160 125H190'},
  'website-refresh': {title:'Website refresh', labels:['Current site','Refined layout','Clear next step'], symbol:'M26 43H82V114H26ZM133 35H200V122H133ZM143 52H189M143 66H189M143 84H174M92 78H123M112 68L123 78L112 88M36 61H72M36 76H72M36 90H62'},
  'workflow-automation': {title:'Connected workflow', labels:['Intake','Rules and handoff','Team visibility'], symbol:'M27 68H69V111H27ZM93 43H138V87H93ZM165 68H207V111H165ZM69 88H93M138 88H165M48 68V45H93M115 87V122H184V111M37 82H58M37 92H56M105 56H126M105 69H126M177 81H196M177 94H196'},
  'business-email-setup': {title:'Business email delivery', labels:['Domain','Mail authentication','Inbox'], symbol:'M30 50H137V116H30ZM30 50L83 87L137 50M147 78H175M163 67L175 78L163 89M182 64L203 54V100L182 111ZM187 82L192 88L199 75'},
  'networking-wifi': {title:'Connected office', labels:['Router','Coverage','Devices'], symbol:'M82 124H143V139H82ZM98 124V112M127 124V112M58 85Q112 24 166 85M77 94Q112 54 147 94M96 103Q112 84 129 103M28 113H57V137H28ZM173 113H202V137H173ZM57 124H82M143 124H173'},
  'it-help': {title:'Support and repair', labels:['Issue','Diagnosis','Resolution'], symbol:'M28 31H179V116H28ZM55 132H150M95 116V132M116 116V132M48 60H64L74 80L88 49L103 89L118 69H154M179 83H201V139H159V116M170 128L177 134L191 116'},
  'security-basics': {title:'Safer access', labels:['Account review','Access controls','Backup plan'], symbol:'M114 27L162 44V79Q162 119 114 141Q66 119 66 79V44ZM95 75H133V105H95ZM103 75V62Q103 48 114 48Q125 48 125 62V75M27 84H66M162 84H202M27 69V99M202 69V99'},
  'google-business-profile': {title:'Local discovery', labels:['Verified details','Maps and search','Customer action'], symbol:'M24 50L69 35L115 50L162 35L207 50V126L162 139L115 125L69 139L24 125ZM69 35V139M115 50V125M162 35V139M96 75Q96 53 115 53Q134 53 134 75Q134 95 115 114Q96 95 96 75ZM107 72A8 8 0 1 0 123 72A8 8 0 1 0 107 72'},
  'care-plans': {title:'Ongoing site care', labels:['Checks','Updates','Support'], symbol:'M56 89A56 56 0 0 1 150 45L166 60M146 62H168V40M171 83A56 56 0 0 1 76 126L61 112M82 109H59V132M109 54V70M90 86H107L118 75L129 95L142 86M109 103V118'},
  'finance-dashboard': {title:'Financial dashboard', labels:['Transactions','Trend review','Account view'], symbol:'M25 34H205V131H25ZM25 49H205M44 110H187M45 68V110M56 97L80 77L105 90L128 65L148 77L178 58M55 127V111M87 127V111M119 127V111M151 127V111M183 127V111'},
  'contact': {title:'Project review', labels:['Tell us the goal','Review the options','Choose the next step'], symbol:'M28 34H157V109H86L61 134V109H28ZM47 55H138M47 71H138M47 87H108M157 63H200V130H177L161 145V130H127V109M172 82H186M172 96H186'},
}

export default function ServiceBlueprint({ kind, compact = false, className = '' }: { kind: string; compact?: boolean; className?: string }) {
  const work = schematics[kind] ?? schematics['website-design']
  const website = kind === 'website-design'
  return (
    <figure className={'relative isolate overflow-hidden rounded-2xl border border-cyan-200/20 bg-[#07111b] ' + className}>
      {website && !compact ? (
        <div className="relative aspect-[2.15] overflow-hidden bg-[#0a1724]">
          <Image src="/images/projects/fuze-boxx-website.png" alt="Fuze Boxx, a Syfernetics commercial website project" fill sizes="(max-width:1024px) 100vw, 48vw" className="object-cover object-top" />
        </div>
      ) : (
        <div className={'relative grid place-items-center overflow-hidden bg-[radial-gradient(ellipse_at_center,#16435a_0%,#0b2334_40%,#06101d_75%)] ' + (compact ? 'h-28' : 'h-48 sm:h-56')}>
          <svg aria-hidden="true" viewBox="0 0 230 155" className={'relative w-full drop-shadow-[0_0_10px_rgba(32,218,253,.4)] ' + (compact ? 'h-24 max-w-40' : 'h-[90%] max-w-[290px]')}>
            <path d="M10 32V10H32M198 10H220V32M220 122V145H198M32 145H10V122" fill="none" stroke="#6fa8bd" strokeWidth="1" opacity=".5"/>
            <path d={work.symbol} fill="none" stroke="#76e7ff" strokeWidth="2.75" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
      )}
      {!compact && <figcaption className="border-t border-cyan-100/10 px-4 py-4">
        <p className="text-[.65rem] font-bold uppercase tracking-[.18em] text-cyan-200">{website ? 'Built website / Fuze Boxx' : 'Service blueprint / '+work.title}</p>
        <ol className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-200">{work.labels.map((label, index) => <li key={label}><span className="mr-2 font-mono text-xs text-cyan-200">0{index + 1}</span>{label}</li>)}</ol>
      </figcaption>}
    </figure>
  )
}
