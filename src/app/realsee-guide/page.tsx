import React from 'react';
import { JourneyCard } from '@/components/realsee-guide/journey-card';
import { ResourceCard } from '@/components/realsee-guide/resource-card';
import { FAQItemComponent } from '@/components/realsee-guide/faq-item';
import { RiBookOpenLine, RiSettings3Line, RiWifiLine, RiCameraLine, RiCloudLine, RiCheckDoubleLine, RiHandHeartLine } from '@remixicon/react';
import { JourneyStep, ResourceLink, FAQItem } from '@/types/realsee-guide';

const JOURNEY_STEPS: JourneyStep[] = [
  { id: 'setup', number: '01', label: 'Setup', description: 'Initialize your Galois device and prepare the environment.', icon: <RiSettings3Line /> },
  { id: 'hardware', number: '02', label: 'Hardware', description: 'Verify hardware connections and calibrate LiDAR sensors.', icon: <RiSettings3Line /> },
  { id: 'connection', number: '03', label: 'Connection', description: 'Connect to the control app and synchronize data feeds.', icon: <RiWifiLine /> },
  { id: 'capture', number: '04', label: 'Capture', description: 'Execute high-precision scanning across targeted zones.', icon: <RiCameraLine /> },
  { id: 'deliver', number: '05', label: 'Deliver', description: 'Upload raw point clouds to the processing cloud.', icon: <RiCloudLine /> },
  { id: 'refine', number: '06', label: 'Refine', description: 'Fine-tune and optimize the generated 3D models.', icon: <RiCheckDoubleLine /> },
  { id: 'cloud', number: '07', label: 'Cloud', description: 'Publish and share final deliverables with stakeholders.', icon: <RiCloudLine /> },
];

const RESOURCES: ResourceLink[] = [
  { label: 'Capture', title: 'Scanning Standards', description: 'Best practices for LiDAR alignment and field coverage.', url: '#', icon: <RiBookOpenLine /> },
  { label: 'Console', title: 'Editor Guide', description: 'How to refine point clouds and clean sensor noise.', url: '#', icon: <RiSettings3Line /> },
  { label: 'Downloads', title: 'Latest Firmware', description: 'Keep your Galois device updated with latest patches.', url: '#', icon: <RiCloudLine /> },
  { label: 'Support', title: 'Knowledge Base', description: 'Search through thousands of solved technical issues.', url: '#', icon: <RiHandHeartLine /> },
];

const FAQS: FAQItem[] = [
  { question: 'What is the optimal distance for LiDAR capture?', answer: 'Keep the device between 2m and 5m for maximum clarity. Avoid reflective surfaces like mirrors.', link: '#' },
  { question: 'How to resolve connection timeouts?', answer: 'Ensure your mobile device is on the 5GHz band of the Galois WiFi and restart the app.', link: '#' },
  { question: 'Where are my files saved after upload?', answer: 'Files are stored in your Project Cloud under "Raw Captures" until finalized.', link: '#' },
];

export default function RealseeGuidePage() {
  return (
    <div className="min-h-screen bg-realsee-bg text-realsee-on-bg font-sans selection:bg-realsee-primary selection:text-white">
      {/* Hero Section */}
      <section className="px-4 py-16 md:py-24 max-w-[1180px] mx-auto">
        <div className="bg-realsee-surface border border-realsee-outline rounded-[28px] p-8 md:p-16 shadow-card flex flex-col md:flex-row items-center gap-12">
          <div className="flex-1 space-y-6 text-center md:text-left">
            <span className="inline-block px-3 py-1 rounded-full bg-realsee-primary-soft text-realsee-primary text-xs font-black uppercase tracking-widest">
              New User Guide
            </span>
            <h1 className="text-4xl md:text-[56px] font-black leading-tight text-realsee-on-bg">
              Master Your <span className="text-realsee-primary">Galois</span> Experience
            </h1>
            <p className="text-base md:text-lg text-realsee-on-bg/70 leading-relaxed max-w-2xl">
              Welcome to the professional LiDAR capture ecosystem. This guide will take you from 
              initial setup to high-fidelity 3D deliverables in seven streamlined steps.
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <button className="px-6 py-3 bg-realsee-primary text-white rounded-full font-bold hover:bg-realsee-primary-strong transition-colors">
                Start Onboarding
              </button>
              <button className="px-6 py-3 border border-realsee-outline rounded-full font-bold hover:bg-realsee-surface-soft transition-colors">
                Browse Resources
              </button>
            </div>
          </div>
          <div className="flex-1 relative w-full max-w-[500px] aspect-square bg-realsee-surface-soft rounded-[28px] overflow-hidden">
             <div className="absolute inset-0 flex items-center justify-center text-realsee-primary/20 font-black text-9xl opacity-20">
                GALOIS
             </div>
             {/* Placeholder for actual product visual */}
             <div className="absolute inset-0 bg-gradient-to-br from-realsee-primary/10 to-transparent" />
          </div>
        </div>
      </section>

      {/* Journey Section */}
      <section className="px-4 py-16 md:py-24 max-w-[1180px] mx-auto overflow-hidden">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-black text-realsee-on-bg">Onboarding Journey</h2>
          <p className="text-realsee-on-bg/60 max-w-xl mx-auto">
            Follow these seven operational steps to ensure the highest quality data capture.
          </p>
        </div>

        <div className="relative grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Animated Path (Desktop only) */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 border-t-2 border-dashed border-realsee-outline -translate-y-1/2 z-0">
             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-realsee-primary to-transparent animate-pulse" />
          </div>
          
          {JOURNEY_STEPS.map((step, idx) => (
            <JourneyCard key={step.id} step={step} />
          ))}
          {/* The grid layout handles the 4+3 split automatically by allowing the last 3 to flow to the next row */}
        </div>
      </section>

      {/* Standards Section */}
      <section className="px-4 py-16 md:py-24 bg-realsee-surface-soft/30">
        <div className="max-w-[1180px] mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-3xl md:text-4xl font-black text-realsee-on-bg">Capture Standards</h2>
            <p className="text-realsee-on-bg/60 max-w-xl mx-auto">
              Operational rules for precision in the field.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { title: 'Distance Control', description: 'Maintain 2m-5m distance from walls. Avoid dead-zones in corners.' },
              { title: 'Route Planning', description: 'Ensure a continuous path with no blind spots. Plan exits before entry.' },
              { title: 'Positioning', description: 'Ensure device is level. Recalibrate if the floor plane shifts.' }
            ].map((item, i) => (
              <div key={i} className="p-6 bg-white border border-realsee-outline rounded-[20px] flex gap-4 items-start shadow-sm">
                <div className="p-2 bg-realsee-surface-muted rounded-full text-realsee-success">
                  <RiCheckDoubleLine className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-realsee-on-bg mb-1">{item.title}</h3>
                  <p className="text-sm text-realsee-on-bg/70 leading-relaxed">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resources Section */}
      <section className="px-4 py-16 md:py-24 max-w-[1180px] mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-black text-realsee-on-bg">Quick Access Resources</h2>
          <p className="text-realsee-on-bg/60 max-w-xl mx-auto">
            Everything you need to master the hardware and software.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {RESOURCES.map((res, i) => (
            <ResourceCard key={i} resource={res} />
          ))}
        </div>
      </section>

      {/* Deliverables Panel */}
      <section className="px-4 py-16 md:py-24 max-w-[1180px] mx-auto">
        <div className="bg-realsee-dark-panel rounded-[28px] p-8 md:p-16 text-white shadow-panel-dark relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-realsee-primary/20 blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="flex flex-col md:flex-row items-center gap-12">
            <div className="flex-1 space-y-6 text-center md:text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-black">Final Deliverables</h2>
              <p className="text-realsee-dark-on-surface-muted leading-relaxed">
                Your raw captures are processed into professional deliverables. 
                Transform point clouds into usable 3D models and floor plans.
              </p>
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                {['Point Cloud', 'Mesh Model', 'BIM Integrated', 'Floor Plan'].map((chip) => (
                    <span key={chip} className="px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-medium backdrop-blur-sm">
                      {chip}
                    </span>
                ))}
              </div>
            </div>
            <div className="flex-1 w-full aspect-video bg-black/40 rounded-[20px] border border-white/10 flex items-center justify-center relative overflow-hidden group">
               <div className="absolute inset-0 bg-gradient-to-tr from-realsee-primary/20 to-transparent opacity-50" />
               <span className="text-white/50 font-medium italic">VR Preview Available</span>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="px-4 py-16 md:py-24 max-w-[1180px] mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-black text-realsee-on-bg">Troubleshooting</h2>
          <p className="text-realsee-on-bg/60 max-w-xl mx-auto">
            Common issues and their quick fixes.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {FAQS.map((faq, i) => (
            <FAQItemComponent key={i} item={faq} />
          ))}
        </div>
      </section>

      {/* Support CTA Section */}
      <section className="px-4 py-16 md:py-24 max-w-[1180px] mx-auto text-center">
        <div className="bg-gradient-to-br from-realsee-primary to-realsee-dark-surface rounded-[28px] p-12 md:p-20 text-white shadow-support relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2" />
          <div className="flex flex-col items-center gap-8">
            <h2 className="text-3xl md:text-4xl font-black mb-2">Need Expert Help?</h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Our specialist team is available to support your field operations. 
              Get in touch to resolve any technical blockers.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button className="px-8 py-4 bg-white text-realsee-primary rounded-full font-black text-lg hover:bg-realsee-surface-soft transition-colors shadow-lg">
                Contact Support
              </button>
              <button className="px-8 py-4 border border-white/30 rounded-full font-black text-lg hover:bg-white/10 transition-colors">
                View Documentation
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
