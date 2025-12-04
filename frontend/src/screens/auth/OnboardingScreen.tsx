
const steps = [
  {
    title: 'Choose Interests',
    body: 'Select topics so we can personalize your smartscroll feed.'
  },
  {
    title: 'Set Learning Goal',
    body: 'Pick your streak target and Spark will keep you accountable.'
  },
  {
    title: 'Unlock Spark Pro',
    body: 'Access premium summaries and certificates with Spark Pro.'
  }
];

const OnboardingScreen = () => (
  <section className="space-y-6">
    <header>
      <p className="text-sm text-white/70">Getting Started</p>
      <h1 className="text-3xl font-bold">Onboarding</h1>
    </header>
    <div className="grid md:grid-cols-3 gap-4">
      {steps.map(step => (
        <div key={step.title} className="bg-surface border border-white/5 rounded-2xl p-4">
          <p className="text-xs text-white/60">Step</p>
          <h3 className="font-semibold">{step.title}</h3>
          <p className="text-sm text-white/70">{step.body}</p>
        </div>
      ))}
    </div>
    <button className="bg-neonGreen text-black font-semibold px-6 py-3 rounded-full">
      Continue to Feed
    </button>
  </section>
);

export default OnboardingScreen;
