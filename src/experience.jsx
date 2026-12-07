import React from 'react';

const roles = [
  {
    company: 'Glasafe', role: 'Order Processing & Dispatch Coordinator', context: 'Direct-to-consumer operations',
    description: 'I follow an order from the stock check to the doorstep. When a shipment stalls, I check its status with the logistics partner and keep the customer updated.',
    details: 'I use Excel and the internal order system to track pending dispatches, delivery exceptions and returns.',
    skills: ['Order fulfillment', 'Shipment tracking', 'Returns', 'Microsoft Excel']
  },
  {
    company: 'Neetrya', role: 'Senior Sales Executive', context: 'Optical retail',
    description: 'I help customers choose eyewear, coordinate billing and handle questions after a sale. Behind the counter, I audit stock and plan replenishment.',
    details: 'I maintain the daily sales report in Excel.',
    skills: ['Optical sales', 'After-sales support', 'Stock audits', 'Sales reporting']
  },
  {
    company: 'Urban Ladder', role: 'Design Consultant', context: 'Jul 2024 – Jan 2025',
    description: 'I helped customers select furniture and furnishings, entered their orders and coordinated billing and delivery. I kept the showroom’s CRM records up to date.',
    details: 'On the floor, I helped verify stock and plan product displays.',
    skills: ['Furniture consultation', 'CRM', 'Order entry', 'Display planning']
  },
  {
    company: 'Lenskart Solutions Limited', role: 'Sales Associate', context: 'May 2022 – Jan 2024',
    description: 'I helped customers choose frames and lenses that suited their prescription, taste and budget. I processed payments and monitored stock for replenishment.',
    skills: ['Eyewear selection', 'Customer service', 'POS billing', 'Stock replenishment']
  },
  {
    company: 'Hyatt Regency Kolkata', role: 'Industrial Trainee', context: 'Feb – Apr 2021',
    description: 'I rotated through front office, housekeeping and food service, helping with guest requests and daily operational reports.',
    skills: ['Guest service', 'Front office', 'Housekeeping', 'Operational reporting']
  }
];

export function Experience({action}) {
  return <section className="wrap section career-collection" id="experience" aria-labelledby="career-title">
    <div className="career-head" id="about"><div><h2 id="career-title">Experience<span>.</span></h2><p>From a hotel front desk to a showroom floor to the dispatch desk.</p></div>{action}</div>
    <div className="role-grid">{roles.map((job,index)=><article className={'role-card'+(index===0?' role-feature':'')} key={job.company}>
      <header><p className="job-meta">{job.context}</p><h3>{job.company}</h3><p className="job-title">{job.role}</p></header>
      <div className="job-scope"><p>{job.description}</p>{job.details&&<p>{job.details}</p>}
      <h4>Skills</h4><ul aria-label={'Skills at '+job.company}>{job.skills.map(s=><li key={s}>{s}</li>)}</ul></div>
    </article>)}</div>
    <p className="degree"><strong>Education</strong><span>BSc in Hospitality and Hotel Administration · IHM Kolkata, 2022</span></p>
  </section>;
}
