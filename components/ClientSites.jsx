'use client';
import { useState } from 'react';
import { clientSites, siteFilters } from '@/data/site';
import Icon from './Icon';

export default function ClientSites() {
  const [filter, setFilter] = useState('All');
  const shown = filter === 'All' ? clientSites : clientSites.filter((s) => s.type === filter);

  return (
    <>
      <div className="tabs" role="tablist" aria-label="Filter client websites">
        {siteFilters.map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} className={filter === f ? 'tab on' : 'tab'} onClick={() => setFilter(f)}>
            {f}
          </button>
        ))}
      </div>
      <div className="sites">
        {shown.map((s) => (
          <a key={s.name} className="site-card" href={s.url} target="_blank" rel="noopener noreferrer">
            <div className="browser">
              <div className="browser-bar"><i /><i /><i /><span>{s.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}</span></div>
              <div className="scroll-shot" role="img" aria-label={`${s.name} website screenshot`} style={{ backgroundImage: `url(${s.shot})` }} />
            </div>
            <div className="site-meta">
              <div>
                <h3>{s.name}</h3>
                <p>{s.note}{s.region ? ` · ${s.region}` : ''}</p>
              </div>
              <span className="badge">{s.type}</span>
            </div>
            <span className="visit">Visit live site <Icon name="arrow" size={16} /></span>
          </a>
        ))}
      </div>
    </>
  );
}
