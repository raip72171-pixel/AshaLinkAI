(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.GrievanceEngine = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const DEPARTMENTS = [
    'Municipal Water Services',
    'Roads & Infrastructure',
    'Electricity Services',
    'Sanitation & Waste',
    'Public Transport',
    'Public Administration',
  ];

  const CATEGORIES = [
    'Water Supply & Pressure',
    'Road Surface & Drainage',
    'Grid Stability & Outages',
    'Waste Collection & Hygiene',
    'Transit Reliability & Routing',
    'Permit & Civic Service Delays',
  ];

  const PRIORITIES = ['Critical', 'High', 'Medium', 'Low'];
  const STATUSES = ['Open', 'Investigating', 'In Progress', 'Resolved'];
  const INTERVENTION_STATUSES = ['Proposed', 'Approved', 'In Progress', 'Completed'];

  const STOP_WORDS = new Set([
    'the', 'and', 'for', 'with', 'from', 'that', 'this', 'are', 'was',
    'has', 'have', 'near', 'into', 'only', 'after', 'during', 'across',
  ]);

  function tokenize(text) {
    if (typeof text !== 'string') return [];
    return text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, ' ')
      .split(/\s+/)
      .filter((word) => word.length > 2 && !STOP_WORDS.has(word));
  }

  function validateComplaintInput(draft) {
    const errors = [];
    if (!draft || typeof draft !== 'object') {
      return { valid: false, errors: ['Invalid complaint payload.'] };
    }
    const title = String(draft.title || '').trim();
    const description = String(draft.description || '').trim();
    const location = String(draft.location || '').trim();

    if (title.length < 4) errors.push('Title must be at least 4 characters long.');
    if (description.length < 10) errors.push('Description must be at least 10 characters long.');
    if (location.length < 2) errors.push('Location or service area is required.');

    return {
      valid: errors.length === 0,
      errors,
      sanitized: {
        title,
        description,
        location,
        department: DEPARTMENTS.includes(draft.department) ? draft.department : DEPARTMENTS[0],
        category: CATEGORIES.includes(draft.category) ? draft.category : CATEGORIES[0],
        priority: PRIORITIES.includes(draft.priority) ? draft.priority : 'Medium',
      },
    };
  }

  function analyzeComplaintLocal(draft, existingComplaints, clusters) {
    const validation = validateComplaintInput(draft);
    if (!validation.valid) {
      throw new Error(validation.errors.join(' '));
    }

    const clean = validation.sanitized;
    const combined = `${clean.title} ${clean.description} ${clean.location}`.toLowerCase();
    const draftTokens = new Set(tokenize(combined));

    const domainRules = [
      {
        keywords: ['water', 'pressure', 'cutoff', 'cutoffs', 'supply', 'tap', 'valve', 'northcrest', 'trickle', 'flow'],
        category: 'Water Supply & Pressure',
        department: 'Municipal Water Services',
        clusterId: 'CLU-101',
        rootCause: 'District pressure-reducing valve or feeder throttling under morning demand peak (hypothesis).',
        actions: ['Inspect DMA-04 pressure & valve logs', 'Verify morning peak supply window'],
        investigation: 'Confirm SCADA pressure telemetry and check adjacent feeder valves before concluding.',
      },
      {
        keywords: ['pothole', 'potholes', 'road', 'asphalt', 'bridge', 'drain', 'runoff', 'crater', 'harbor', 'port access'],
        category: 'Road Surface & Drainage',
        department: 'Roads & Infrastructure',
        clusterId: 'CLU-102',
        rootCause: 'Surface runoff accumulation and sub-base moisture weakening under repeated axle loads (hypothesis).',
        actions: ['Clear nearby curb scuppers/drains', 'Schedule pavement distress & drainage inspection'],
        investigation: 'Check recent rainfall correlation and sub-base saturation before full resurfacing.',
      },
      {
        keywords: ['voltage', 'power', 'outage', 'blackout', 'flicker', 'feeder', 'transformer', 'westgate', 'electricity', 'dimming'],
        category: 'Grid Stability & Outages',
        department: 'Electricity Services',
        clusterId: 'CLU-103',
        rootCause: 'Feeder load unbalance or transformer tap/neutral stress during peak load hours (hypothesis).',
        actions: ['Run evening peak voltage & thermal check on feeder', 'Balance phase load across secondary circuits'],
        investigation: 'Verify peak-hour load logs and inspect overhead splices/connections.',
      },
      {
        keywords: ['garbage', 'waste', 'bin', 'bins', 'pickup', 'collection', 'odor', 'market', 'sanitation', 'leachate'],
        category: 'Waste Collection & Hygiene',
        department: 'Sanitation & Waste',
        clusterId: 'CLU-104',
        rootCause: 'Collection frequency or bin capacity misaligned with localized waste generation spikes (hypothesis).',
        actions: ['Audit bin fill rates & route completion logs', 'Add peak-day collection pass or extra bin capacity'],
        investigation: 'Check route GPS timestamps and local stall/household generation changes.',
      },
      {
        keywords: ['bus', 'route 14', 'schedule', 'late', 'bunching', 'headway', 'transit', 'hub', 'commute'],
        category: 'Transit Reliability & Routing',
        department: 'Public Transport',
        clusterId: 'CLU-105',
        rootCause: 'Corridor congestion and dwell variability causing headway drift and bus bunching (hypothesis).',
        actions: ['Compare AVL actual vs. scheduled headways', 'Apply timing-point holding/spacing controls'],
        investigation: 'Review morning peak traffic bottlenecks and terminal dispatch intervals.',
      },
    ];

    let bestRule = null;
    let bestScore = 0;

    for (const rule of domainRules) {
      const hits = rule.keywords.filter((kw) => combined.includes(kw)).length;
      if (hits > bestScore) {
        bestScore = hits;
        bestRule = rule;
      }
    }

    const inferredCategory = bestRule && bestScore > 0 ? bestRule.category : clean.category;
    const inferredDepartment = bestRule && bestScore > 0 ? bestRule.department : clean.department;

    let inferredPriority = clean.priority;
    if (!draft.priority) {
      if (combined.includes('emergency') || combined.includes('cutoffs') || combined.includes('crater')) {
        inferredPriority = 'High';
      } else if (bestScore >= 2) {
        inferredPriority = 'High';
      } else {
        inferredPriority = 'Medium';
      }
    }

    const locationAnchor = clean.location.toLowerCase().split(',')[0].trim();
    const related = (existingComplaints || [])
      .map((item) => {
        const itemTokens = new Set(tokenize(`${item.title} ${item.description} ${item.location}`));
        let score = 0;
        draftTokens.forEach((tok) => {
          if (itemTokens.has(tok)) score += 1;
        });
        if (item.department === inferredDepartment) score += 1.5;
        if (locationAnchor && item.location && item.location.toLowerCase().includes(locationAnchor)) {
          score += 2.5;
        }
        return { id: item.id, score };
      })
      .filter((entry) => entry.score >= 2.5)
      .sort((a, b) => b.score - a.score)
      .slice(0, 4)
      .map((entry) => entry.id);

    const matchedCluster =
      bestRule && bestScore >= 2
        ? (clusters || []).find((cl) => cl.id === bestRule.clusterId) || null
        : null;

    const confidence = bestScore >= 3 ? 82 : bestScore === 2 ? 71 : 54;

    return {
      mode: 'Simulated Local Engine',
      isSimulated: true,
      category: inferredCategory,
      department: inferredDepartment,
      priority: inferredPriority,
      shortSummary: clean.description.slice(0, 130) + (clean.description.length > 130 ? '…' : ''),
      relatedComplaintIds: related,
      matchedClusterId: matchedCluster ? matchedCluster.id : null,
      likelyRootCause: bestRule
        ? bestRule.rootCause
        : 'Insufficient multi-report correlation to confirm a systemic root cause yet (hypothesis).',
      evidence: [
        `Matched ${bestScore} domain/location signal(s) and ${related.length} related complaint record(s).`,
        `Routed to ${inferredDepartment} under ${inferredCategory}.`,
      ],
      confidence,
      recommendedActions: bestRule
        ? bestRule.actions
        : ['Monitor incoming tickets in this service area for recurring patterns'],
      furtherInvestigationNeeded: bestRule
        ? bestRule.investigation
        : 'Collect additional field telemetry before escalating to systemic intervention.',
    };
  }

  function computeMetrics(complaints, clusters) {
    const list = Array.isArray(complaints) ? complaints : [];
    const clusterList = Array.isArray(clusters) ? clusters : [];

    const total = list.length;
    const resolved = list.filter((c) => c.status === 'Resolved').length;
    const highPriorityOpen = list.filter(
      (c) => (c.priority === 'Critical' || c.priority === 'High') && c.status !== 'Resolved'
    ).length;

    const resolvedHours = list.filter((c) => c.status === 'Resolved' && typeof c.resolutionHours === 'number');
    const avgResolutionHours = resolvedHours.length
      ? Number((resolvedHours.reduce((sum, c) => sum + c.resolutionHours, 0) / resolvedHours.length).toFixed(1))
      : null;

    const activeClusterIds = new Set(list.map((c) => c.clusterId).filter(Boolean));
    const recurringClustersCount = clusterList.filter((cl) => activeClusterIds.has(cl.id)).length;

    return {
      total,
      resolved,
      resolutionRate: total ? Math.round((resolved / total) * 100) : 0,
      highPriorityOpen,
      avgResolutionHours,
      recurringClustersCount,
    };
  }

  function buildCsvContent(complaints) {
    const headers = ['id', 'title', 'description', 'category', 'department', 'date', 'status', 'priority', 'location', 'clusterId'];
    const escapeCell = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = (complaints || []).map((item) => headers.map((h) => escapeCell(item[h])).join(','));
    return [headers.join(','), ...rows].join('\n');
  }

  return {
    DEPARTMENTS,
    CATEGORIES,
    PRIORITIES,
    STATUSES,
    INTERVENTION_STATUSES,
    tokenize,
    validateComplaintInput,
    analyzeComplaintLocal,
    computeMetrics,
    buildCsvContent,
  };
});
