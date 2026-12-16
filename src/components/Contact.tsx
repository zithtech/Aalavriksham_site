import { useState, type FormEvent } from 'react'
import { enquiryOptions, services, site, type ServiceId } from '../content/site'
import { Choice } from './Choice'
import { ServiceArt } from './ServiceArt'

const asOptions = (list: readonly string[]) => list.map((value) => ({ value, label: value }))

type Props = { service: ServiceId; onServiceChange: (id: ServiceId) => void }

export function Contact({ service, onServiceChange }: Props) {
  const [who, setWho] = useState<string>(enquiryOptions.who[0])
  const [when, setWhen] = useState<string>(enquiryOptions.when[0])
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [status, setStatus] = useState('')

  const serviceName = services.find((s) => s.id === service)!.name
  const message = [
    `Hello ${site.contactPerson},`,
    '',
    `I am looking for ${serviceName.toLowerCase()} for ${who}, ${when}.`,
    '',
    `Name: ${name.trim()}`,
    `Phone: ${phone.trim()}`,
  ].join('\n')

  // No backend yet: the enquiry opens, ready to send, in the visitor's email app.
  const submit = (e: FormEvent) => {
    e.preventDefault()
    const subject = `Enquiry: ${serviceName}`
    location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`
    setStatus('Your email app should open with the message ready. Press send there to reach us.')
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message)
      setStatus(`Message copied. You can paste it into an email to ${site.email}.`)
    } catch {
      setStatus(`Copying isn’t available in this browser. Please call ${site.phones[0].label}.`)
    }
  }

  return (
    <section className="contact wrap" id="contact">
      <form className="enquiry" onSubmit={submit}>
        <h2>Tell us who needs care</h2>
        <div className="enquiry__sentence">
          I am looking for{' '}
          <Choice
            label="Service"
            value={service}
            options={services.map((s) => ({
              value: s.id,
              label: s.name.toLowerCase(),
              art: <ServiceArt id={s.id} small />,
            }))}
            onChange={onServiceChange}
          />{' '}
          for <Choice label="Who needs care" value={who} options={asOptions(enquiryOptions.who)} onChange={setWho} />{' '}
          <Choice label="When" value={when} options={asOptions(enquiryOptions.when)} onChange={setWhen} />
        </div>
        <div className="enquiry__fields">
          <label>
            Your name
            <input required autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label>
            Your phone number
            <input
              required
              type="tel"
              autoComplete="tel"
              pattern="[+0-9 \-]{8,}"
              title="Enter a phone number using digits"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </label>
        </div>
        <div className="actions">
          <button className="button" type="submit">
            Write the email
          </button>
          <button className="text-link" type="button" onClick={copy}>
            Copy the message
          </button>
        </div>
        <p className="enquiry__status" role="status">
          {status}
        </p>
      </form>

      <address className="details">
        <h2>Or speak to {site.contactPerson}</h2>
        {site.phones.map((p) => (
          <a key={p.href} className="details__phone" href={p.href}>
            {p.label}
          </a>
        ))}
        <a className="text-link details__email" href={`mailto:${site.email}`}>
          {site.email}
        </a>
        <p>
          {site.address.map((line) => (
            <span key={line}>{line}</span>
          ))}
        </p>
        <a className="text-link" href={site.mapUrl} target="_blank" rel="noreferrer">
          Open in Google Maps
        </a>
      </address>
    </section>
  )
}
