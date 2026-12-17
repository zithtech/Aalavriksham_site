import { useState } from 'react'
import { Contact } from '../components/Contact'
import { Facilities } from '../components/Facilities'
import { Faq } from '../components/Faq'
import { Hero } from '../components/Hero'
import { HomeCare } from '../components/HomeCare'
import { Meaning } from '../components/Meaning'
import { PromiseBand } from '../components/PromiseBand'
import { ResidentsPreview } from '../components/ResidentsPreview'
import { Services } from '../components/Services'
import type { ServiceId } from '../content/site'

export function Home() {
  const [service, setService] = useState<ServiceId>('living')

  return (
    <>
      <Hero />
      <Meaning />
      <Services onEnquire={setService} />
      <HomeCare />
      <Facilities />
      <PromiseBand />
      <ResidentsPreview />
      <Faq />
      <Contact service={service} onServiceChange={setService} />
    </>
  )
}
