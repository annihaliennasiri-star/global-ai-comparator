let toolsDatabase = [];

async function init() {
  try {
    const response = await fetch('tools.json');
    toolsDatabase = await response.json();
  } catch (error) {
    console.error('Error loading tools.json:', error);
  }
}

init();

document.getElementById('match-form').addEventListener('submit', function (e) {
  e.preventDefault();

  const goal = document.getElementById('goal').value;
  const skill = parseInt(document.getElementById('skill').value, 10);
  const usage = document.getElementById('usage').value;
  const budget = parseInt(document.getElementById('budget').value, 10);

  const categoryTools = toolsDatabase.filter(tool => tool.category === goal);

  const scoredTools = categoryTools.map(tool => {
    let score = 50;
    let verdictNotes = [];
    let estimatedMonthlyCost = tool.monthly_price;

    if (budget === 0) {
      if (tool.has_free_tier) {
        score += 30;
        estimatedMonthlyCost = 0;
        verdictNotes.push("Fits your $0 budget with a functional free tier.");
      } else {
        score -= 45;
        verdictNotes.push("Warning: No free tier available.");
      }
    } else if (usage === 'sporadic' && tool.has_free_tier) {
      score += 28;
      estimatedMonthlyCost = 0;
      verdictNotes.push("Smart Save: Your sporadic usage fits inside the free tier—no need to pay monthly.");
    } else if (tool.monthly_price <= budget) {
      score += 25;
      verdictNotes.push(`Fits comfortably within your $${budget}/mo budget.`);
    } else {
      score -= 25;
      verdictNotes.push(`Exceeds your $${budget}/mo target ($${tool.monthly_price}/mo).`);
    }

    if (skill >= tool.min_skill && skill <= tool.max_skill) {
      score += 20;
      if (skill === 1) verdictNotes.push("Zero learning curve for beginners.");
    } else if (skill < tool.min_skill) {
      score -= 20;
      verdictNotes.push("Steeper learning curve for beginners.");
    } else {
      score += 5;
    }

    if (tool.ideal_usage.includes(usage)) {
      score += 10;
    }

    const finalScore = Math.max(45, Math.min(99, score));
    const annualSavings = Math.max(0, (tool.competitor_benchmark_price - estimatedMonthlyCost) * 12);

    return {
      ...tool,
      finalScore,
      estimatedMonthlyCost,
      annualSavings,
      verdict: verdictNotes[0] || "Solid all-around performer for your profile."
    };
  });

  scoredTools.sort((a, b) => b.finalScore - a.finalScore);
  renderResults(scoredTools, budget, usage);
});

function renderResults(tools, budget, usage) {
  const container = document.getElementById('results-container');
  const list = document.getElementById('results-list');
  const summaryBadge = document.getElementById('summary-badge');

  container.classList.remove('hidden');
  summaryBadge.textContent = `Filtered for ${usage.toUpperCase()} usage • Max budget $${budget}/mo`;
  list.innerHTML = '';

  tools.forEach((tool, index) => {
    const isTopPick = index === 0;
    const badgeColor = tool.finalScore >= 85 ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-blue-500/10 text-blue-400 border-blue-500/30';

    const card = document.createElement('div');
    card.className = `p-6 rounded-2xl bg-slate-900 border ${isTopPick ? 'border-blue-500 shadow-lg shadow-blue-950/30' : 'border-slate-800'} transition`;

    card.innerHTML = `
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
        <div>
          <div class="flex items-center gap-3">
            ${isTopPick ? '<span class="bg-blue-600 text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded">Best ROI Match</span>' : ''}
            <h3 class="text-2xl font-bold text-white">${tool.name}</h3>
            <span class="text-xs font-bold px-2.5 py-1 rounded-full border ${badgeColor}">${tool.finalScore}% Match</span>
          </div>
          <p class="text-slate-400 text-sm mt-1">${tool.tagline}</p>
        </div>

        <div class="md:text-right shrink-0">
          <div class="text-2xl font-extrabold text-white">
            ${tool.estimatedMonthlyCost === 0 ? '$0 <span class="text-xs font-normal text-emerald-400">/mo (Free Tier)</span>' : `$${tool.estimatedMonthlyCost} <span class="text-xs font-normal text-slate-400">/mo</span>`}
          </div>
          ${tool.annualSavings > 0 ? `<div class="text-xs font-semibold text-emerald-400">Est. Annual Savings: $${tool.annualSavings}/yr</div>` : ''}
        </div>
      </div>

      <div class="bg-slate-950/80 border border-slate-800/80 rounded-xl p-4 mb-5 space-y-2 text-xs">
        <p class="text-blue-300 font-semibold">⚡ Engineer's Verdict: <span class="text-slate-300 font-normal">${tool.verdict}</span></p>
        <p class="text-slate-400"><strong class="text-slate-300">Real Free-Tier Limit:</strong> ${tool.free_tier_reality}</p>
        <div class="flex flex-wrap gap-4 pt-1 text-slate-400">
          <span>Commercial Use (Free): <strong class="${tool.commercial_rights_free ? 'text-emerald-400' : 'text-amber-400'}">${tool.commercial_rights_free ? 'Yes' : 'Paid Only'}</strong></span>
          <span>Trains AI on your data: <strong class="${!tool.trains_on_data ? 'text-emerald-400' : 'text-amber-400'}">${tool.trains_on_data ? 'Yes (Opt-out needed)' : 'No (Private)'}</strong></span>
        </div>
      </div>

      <div class="flex justify-end">
        <a href="${tool.affiliate_url}" target="_blank" rel="noopener noreferrer sponsored"
           class="w-full md:w-auto text-center bg-blue-600 hover:bg-blue-500 text-white font-semibold px-6 py-3 rounded-xl transition text-sm">
          Visit Official Website →
        </a>
      </div>
    `;

    list.appendChild(card);
  });

  container.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
