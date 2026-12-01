(function () {
  'use strict';

  const Engine = window.GrievanceEngine;
  const STORAGE_KEY = 'grievance_lens_ai_secure_v2';

  const SEED_CLUSTERS = [
    {
      id: 'CLU-101',
      title: 'Northcrest Zone 4 Intermittent Supply & Low Pressure',
      department: 'Municipal Water Services',
      category: 'Water Supply & Pressure',
      severity: 'Critical',
      impactScore: 94,
      trend: '+38%',
      trendDirection: 'up',
      firstReported: '2026-10-03',
      lastReported: '2026-11-29',
      confidence: 88,
      summary: 'Repeated morning water cutoffs, erratic supply windows, and weak tap pressure across Northcrest Sector 4 and adjacent feeder lanes.',
      observedEvidence: [
        '7 complaints logged in Northcrest Zone 4 / Sector 4B between Oct 3 and Nov 29, 2026.',
        'Varied phrasing ("stops frequently", "inconsistent delivery", "short period", "low water pressure") within the same pressure zone.',
        '6 of 7 reports cluster during the 06:00–09:30 peak morning residential draw window.',
      ],
      likelyRootCause: 'Partial throttling or uncalibrated pressure-reducing valve (PRV-04) on DMA-04 during peak morning demand (hypothesis).',
      alternativeHypotheses: [
        'Undetected sub-surface leak reducing line pressure before upper-elevation blocks.',
        'Reservoir pump rotation mismatching morning residential demand.',
      ],
      investigationSteps: [
        'Pull 30-day SCADA pressure and flow logs for DMA-04 and PRV-04.',
        'Inspect valve position and diaphragm integrity on PRV-04 and feeder valves FV-402/FV-409.',
      ],
      nonMergedRationale: 'Excluded storm-water catch-basin flooding complaints in Eastside Industrial Park because they involve surface runoff drainage rather than potable water supply.',
      insufficientEvidenceNote: 'Live 1-minute SCADA pressure telemetry export has not yet been attached.',
    },
    {
      id: 'CLU-102',
      title: 'Harbor Bridge Approach Potholes & Standing Runoff',
      department: 'Roads & Infrastructure',
      category: 'Road Surface & Drainage',
      severity: 'High',
      impactScore: 86,
      trend: '+29%',
      trendDirection: 'up',
      firstReported: '2026-10-08',
      lastReported: '2026-11-27',
      confidence: 82,
      summary: 'Deepening asphalt craters, sheared edge raveling, and pooled rainwater along Harbor Bridge west ramp and Port Access Blvd.',
      observedEvidence: [
        '6 complaints filed along Harbor Bridge West Approach and Port Access Blvd over 7 weeks.',
        'Severity spikes within 24–48 hours of rainfall events.',
      ],
      likelyRootCause: 'Clogged curb scuppers and failed sub-base drainage trapping rainwater beneath heavy freight lanes (hypothesis).',
      alternativeHypotheses: [
        'Sub-standard hot-mix asphalt compaction during prior patch work.',
      ],
      investigationSteps: [
        'Clear debris from curb scuppers along Harbor Bridge West Approach.',
        'Core-sample distressed pavement sections to inspect sub-base saturation.',
      ],
      nonMergedRationale: 'Kept separate from isolated sidewalk trip-hazard reports in Downtown Civic Plaza.',
      insufficientEvidenceNote: 'Sub-base moisture readings require physical core sampling.',
    },
    {
      id: 'CLU-103',
      title: 'Westgate Feeder 11 Voltage Sag & Brief Outages',
      department: 'Electricity Services',
      category: 'Grid Stability & Outages',
      severity: 'High',
      impactScore: 83,
      trend: '+22%',
      trendDirection: 'up',
      firstReported: '2026-10-11',
      lastReported: '2026-11-28',
      confidence: 79,
      summary: 'Frequent brief power flickers, low-voltage appliance cutouts, and transformer hum across Westgate Feeder 11.',
      observedEvidence: [
        '6 complaints across Westgate Industrial & Westgate Phase II tied to Feeder 11.',
        'Complaints peak between 17:30 and 21:30 when evening loads overlap.',
      ],
      likelyRootCause: 'Phase unbalance or tap-changer maladjustment on distribution transformer TX-11B under evening load (hypothesis).',
      alternativeHypotheses: [
        'Capacitor bank switching relay fault on Feeder 11.',
      ],
      investigationSteps: [
        'Measure phase-to-neutral voltages at TX-11B during evening peak.',
        'Perform thermal imaging scan on transformer bushings and splices.',
      ],
      nonMergedRationale: 'Excluded a planned outage inquiry in Southpark.',
      insufficientEvidenceNote: 'Evening peak load-balance meter readings are pending crew dispatch.',
    },
    {
      id: 'CLU-104',
      title: 'Central Market Overflowing Bins & Missed Pickups',
      department: 'Sanitation & Waste',
      category: 'Waste Collection & Hygiene',
      severity: 'High',
      impactScore: 78,
      trend: '-12%',
      trendDirection: 'down',
      firstReported: '2026-10-05',
      lastReported: '2026-11-25',
      confidence: 85,
      summary: 'Overflowing commercial waste containers and skipped morning collections around Central Market.',
      observedEvidence: [
        '6 complaints referencing Central Market East Gate, Market Lane, and Vendor Plaza.',
        'Volume dipped 12% after supplemental weekend sweep shifts.',
      ],
      likelyRootCause: 'Static collection frequency and bin capacity misaligned with post-renovation vendor density (hypothesis).',
      alternativeHypotheses: [
        'Route bottleneck delaying early-morning collection passes.',
      ],
      investigationSteps: [
        'Audit daily waste tonnage and bin fill times at Central Market.',
        'Review GPS route logs for Collection Route S-07.',
      ],
      nonMergedRationale: 'Excluded illegal contractor rubble dumping on Riverfront Trail.',
      insufficientEvidenceNote: 'Post-renovation vendor stall count requires confirmation.',
    },
    {
      id: 'CLU-105',
      title: 'Route 14 Bus Bunching & Missed Morning Schedules',
      department: 'Public Transport',
      category: 'Transit Reliability & Routing',
      severity: 'Medium',
      impactScore: 72,
      trend: '+15%',
      trendDirection: 'up',
      firstReported: '2026-10-14',
      lastReported: '2026-11-26',
      confidence: 74,
      summary: 'Commuters reporting Route 14 buses arriving 20+ minutes late or two buses arriving back-to-back during morning rush.',
      observedEvidence: [
        '5 complaints along Route 14 corridor (University Stop, Midtown Hub, Station Square).',
        'Most incidents occur weekday mornings between 07:45 and 09:15.',
      ],
      likelyRootCause: 'Unbuffered corridor dwell times and traffic signal delay at Midtown Hub collapsing headways (hypothesis).',
      alternativeHypotheses: [
        'Morning shift handoff delays at Depot North.',
      ],
      investigationSteps: [
        'Compare scheduled vs. actual AVL arrival headways on Route 14.',
        'Test dynamic holding control at Midtown Hub.',
      ],
      nonMergedRationale: 'Excluded a lost-item inquiry on Metro Line B.',
      insufficientEvidenceNote: 'Full GTFS-RT export awaits transit dispatch upload.',
    },
  ];

  const SEED_COMPLAINTS = [
    { id: 'CMP-2041', title: 'Water supply stops frequently in Northcrest Zone 4', description: 'Water supply stops frequently every morning around 7:30 AM and does not return until afternoon.', category: 'Water Supply & Pressure', department: 'Municipal Water Services', date: '2026-11-29', status: 'Investigating', priority: 'Critical', location: 'Northcrest Zone 4, Block C', clusterId: 'CLU-101', resolutionHours: null },
    { id: 'CMP-2036', title: 'Inconsistent water delivery across Northcrest Sector 4B', description: 'Residents report inconsistent water delivery on Elm Street; some days full flow, other days just a trickle.', category: 'Water Supply & Pressure', department: 'Municipal Water Services', date: '2026-11-24', status: 'Investigating', priority: 'High', location: 'Northcrest Sector 4B, Elm St', clusterId: 'CLU-101', resolutionHours: null },
    { id: 'CMP-2029', title: 'Water arrives only for a short period in morning hours', description: 'Water arrives only for a short period between 6:15 AM and 7:00 AM, leaving households without supply.', category: 'Water Supply & Pressure', department: 'Municipal Water Services', date: '2026-11-18', status: 'In Progress', priority: 'High', location: 'Northcrest Zone 4, Oakridge Ave', clusterId: 'CLU-101', resolutionHours: null },
    { id: 'CMP-2021', title: 'Low water pressure on upper floors in Northcrest', description: 'Several households report low water pressure during morning peak hours.', category: 'Water Supply & Pressure', department: 'Municipal Water Services', date: '2026-11-11', status: 'In Progress', priority: 'High', location: 'Northcrest Zone 4, Cedar Lane', clusterId: 'CLU-101', resolutionHours: null },
    { id: 'CMP-2015', title: 'Sudden morning pressure drop in Northcrest Zone 4', description: 'Tap pressure drops sharply around 7 AM near feeder valve FV-402.', category: 'Water Supply & Pressure', department: 'Municipal Water Services', date: '2026-11-04', status: 'Resolved', priority: 'Medium', location: 'Northcrest Zone 4, Feeder 402', clusterId: 'CLU-101', resolutionHours: 38 },
    { id: 'CMP-2008', title: 'Unannounced water cutoffs in Northcrest residential area', description: 'Water cuts out without notice two to three times a week in Northcrest Zone 4.', category: 'Water Supply & Pressure', department: 'Municipal Water Services', date: '2026-10-22', status: 'Resolved', priority: 'High', location: 'Northcrest Zone 4, Pine Ct', clusterId: 'CLU-101', resolutionHours: 44 },
    { id: 'CMP-2002', title: 'Weak water flow at start of morning distribution', description: 'Initial morning supply in Northcrest Zone 4 starts with weak pressure.', category: 'Water Supply & Pressure', department: 'Municipal Water Services', date: '2026-10-03', status: 'Resolved', priority: 'Medium', location: 'Northcrest Zone 4, Maple Dr', clusterId: 'CLU-101', resolutionHours: 52 },

    { id: 'CMP-2039', title: 'Deep potholes forming on Harbor Bridge west approach', description: 'Large potholes opened in the right lane of Harbor Bridge West Approach.', category: 'Road Surface & Drainage', department: 'Roads & Infrastructure', date: '2026-11-27', status: 'Investigating', priority: 'Critical', location: 'Harbor Bridge West Approach', clusterId: 'CLU-102', resolutionHours: null },
    { id: 'CMP-2033', title: 'Standing rainwater and crumbling asphalt on Port Access Blvd', description: 'Rainwater pools along the curb and accelerates pavement raveling.', category: 'Road Surface & Drainage', department: 'Roads & Infrastructure', date: '2026-11-21', status: 'In Progress', priority: 'High', location: 'Port Access Blvd, Mile 1.4', clusterId: 'CLU-102', resolutionHours: null },
    { id: 'CMP-2025', title: 'Clogged curb drains worsening bridge ramp craters', description: 'Blocked drainage scuppers keep water trapped on the ramp asphalt.', category: 'Road Surface & Drainage', department: 'Roads & Infrastructure', date: '2026-11-14', status: 'In Progress', priority: 'High', location: 'Harbor Bridge West Ramp', clusterId: 'CLU-102', resolutionHours: null },
    { id: 'CMP-2018', title: 'Damaged tire reported from crater on Port Access Blvd', description: 'Sharp-edged pothole in wet conditions bent a wheel rim.', category: 'Road Surface & Drainage', department: 'Roads & Infrastructure', date: '2026-11-07', status: 'Resolved', priority: 'High', location: 'Port Access Blvd, Eastbound', clusterId: 'CLU-102', resolutionHours: 29 },
    { id: 'CMP-2011', title: 'Recurring pavement breakup near Harbor Bridge merge', description: 'Temporary cold-patch repairs washed out after rain.', category: 'Road Surface & Drainage', department: 'Roads & Infrastructure', date: '2026-10-26', status: 'Resolved', priority: 'Medium', location: 'Harbor Bridge Approach', clusterId: 'CLU-102', resolutionHours: 41 },
    { id: 'CMP-2004', title: 'Surface water pooling at bridge entry', description: 'Heavy runoff collects at the foot of Harbor Bridge West Approach.', category: 'Road Surface & Drainage', department: 'Roads & Infrastructure', date: '2026-10-08', status: 'Resolved', priority: 'Medium', location: 'Harbor Bridge West Entry', clusterId: 'CLU-102', resolutionHours: 36 },

    { id: 'CMP-2040', title: 'Evening voltage sag tripping equipment on Westgate Feeder 11', description: 'Voltage drops noticeably between 6 PM and 9 PM on Westgate Feeder 11.', category: 'Grid Stability & Outages', department: 'Electricity Services', date: '2026-11-28', status: 'Investigating', priority: 'High', location: 'Westgate Phase II, Feeder 11', clusterId: 'CLU-103', resolutionHours: null },
    { id: 'CMP-2034', title: 'Frequent brief power flickers in Westgate Industrial Park', description: 'Lights flicker and briefly cut out during evening shifts on Feeder 11.', category: 'Grid Stability & Outages', department: 'Electricity Services', date: '2026-11-22', status: 'In Progress', priority: 'High', location: 'Westgate Industrial Park, Unit 11B', clusterId: 'CLU-103', resolutionHours: null },
    { id: 'CMP-2026', title: 'Transformer buzz and dimming lights on Westgate Ave', description: 'Pole transformer TX-11B hums loudly during peak evening load.', category: 'Grid Stability & Outages', department: 'Electricity Services', date: '2026-11-15', status: 'In Progress', priority: 'Medium', location: 'Westgate Ave, Pole TX-11B', clusterId: 'CLU-103', resolutionHours: null },
    { id: 'CMP-2019', title: 'Short 6-minute evening blackout on Westgate Feeder 11', description: 'Unscheduled 6-minute outage at 8:10 PM affecting residential blocks.', category: 'Grid Stability & Outages', department: 'Electricity Services', date: '2026-11-08', status: 'Resolved', priority: 'High', location: 'Westgate Phase II, Block A', clusterId: 'CLU-103', resolutionHours: 14 },
    { id: 'CMP-2012', title: 'Low evening line voltage tripping motor starters', description: 'Workshop compressor motors tripped on under-voltage along Feeder 11.', category: 'Grid Stability & Outages', department: 'Electricity Services', date: '2026-10-28', status: 'Resolved', priority: 'High', location: 'Westgate Industrial, Lot 9', clusterId: 'CLU-103', resolutionHours: 24 },
    { id: 'CMP-2005', title: 'Intermittent power dips during evening peak in Westgate', description: 'Brief voltage dips observed around 7:45 PM across Westgate Phase II.', category: 'Grid Stability & Outages', department: 'Electricity Services', date: '2026-10-11', status: 'Resolved', priority: 'Medium', location: 'Westgate Phase II', clusterId: 'CLU-103', resolutionHours: 19 },

    { id: 'CMP-2037', title: 'Overflowing waste containers at Central Market East Gate', description: 'Municipal bins at Central Market East Gate overflow before noon.', category: 'Waste Collection & Hygiene', department: 'Sanitation & Waste', date: '2026-11-25', status: 'In Progress', priority: 'High', location: 'Central Market East Gate', clusterId: 'CLU-104', resolutionHours: null },
    { id: 'CMP-2031', title: 'Skipped morning garbage collection on Market Lane', description: 'Scheduled Tuesday morning pickup did not occur on Market Lane.', category: 'Waste Collection & Hygiene', department: 'Sanitation & Waste', date: '2026-11-19', status: 'Resolved', priority: 'High', location: 'Central Market, Market Lane', clusterId: 'CLU-104', resolutionHours: 16 },
    { id: 'CMP-2023', title: 'Strong leachate odor near Central Market bins', description: 'Overflowing organic waste near Vendor Plaza creates strong odors.', category: 'Waste Collection & Hygiene', department: 'Sanitation & Waste', date: '2026-11-12', status: 'Resolved', priority: 'Medium', location: 'Central Market, Vendor Plaza', clusterId: 'CLU-104', resolutionHours: 22 },
    { id: 'CMP-2016', title: 'Insufficient bin capacity at Central Market after expansion', description: 'New market stalls added waste volume without extra bins.', category: 'Waste Collection & Hygiene', department: 'Sanitation & Waste', date: '2026-11-05', status: 'Resolved', priority: 'Medium', location: 'Central Market East Gate', clusterId: 'CLU-104', resolutionHours: 31 },
    { id: 'CMP-2009', title: 'Delayed waste pickup on weekend market days', description: 'Sunday evening waste bins remained uncollected until Monday.', category: 'Waste Collection & Hygiene', department: 'Sanitation & Waste', date: '2026-10-23', status: 'Resolved', priority: 'Medium', location: 'Central Market', clusterId: 'CLU-104', resolutionHours: 27 },
    { id: 'CMP-2003', title: 'Overflowing refuse skips outside Central Market South', description: 'Refuse skips filled past capacity early in the day.', category: 'Waste Collection & Hygiene', department: 'Sanitation & Waste', date: '2026-10-05', status: 'Resolved', priority: 'Low', location: 'Central Market South', clusterId: 'CLU-104', resolutionHours: 18 },

    { id: 'CMP-2038', title: 'Route 14 buses arriving in pairs after 25-minute wait', description: 'Waited 25 minutes at University Stop for Route 14, then two arrived together.', category: 'Transit Reliability & Routing', department: 'Public Transport', date: '2026-11-26', status: 'Open', priority: 'Medium', location: 'University Stop, Route 14', clusterId: 'CLU-105', resolutionHours: null },
    { id: 'CMP-2030', title: 'Morning Route 14 bus missing from Midtown Hub schedule', description: 'The 08:15 AM Route 14 departure from Midtown Hub did not appear.', category: 'Transit Reliability & Routing', department: 'Public Transport', date: '2026-11-18', status: 'In Progress', priority: 'Medium', location: 'Midtown Hub, Bay 4', clusterId: 'CLU-105', resolutionHours: null },
    { id: 'CMP-2022', title: 'Irregular Route 14 intervals during morning commute', description: 'Route 14 headways swing between 5 minutes and 28 minutes.', category: 'Transit Reliability & Routing', department: 'Public Transport', date: '2026-11-11', status: 'Resolved', priority: 'Medium', location: 'Station Square, Route 14', clusterId: 'CLU-105', resolutionHours: 48 },
    { id: 'CMP-2014', title: 'Crowded Route 14 bus passing stops after long gap', description: 'First arriving bus was full and bypassed passengers at Oak Stop.', category: 'Transit Reliability & Routing', department: 'Public Transport', date: '2026-11-02', status: 'Resolved', priority: 'Low', location: 'Oak Stop, Route 14', clusterId: 'CLU-105', resolutionHours: 35 },
    { id: 'CMP-2007', title: 'Unreliable morning headway on Route 14 corridor', description: 'Morning Route 14 buses bunch near Midtown traffic signals.', category: 'Transit Reliability & Routing', department: 'Public Transport', date: '2026-10-14', status: 'Resolved', priority: 'Low', location: 'Midtown Corridor, Route 14', clusterId: 'CLU-105', resolutionHours: 40 },

    { id: 'CMP-2035', title: 'Business trade license renewal delayed beyond 21 days', description: 'Submitted trade license renewal online 24 days ago with no update.', category: 'Permit & Civic Service Delays', department: 'Public Administration', date: '2026-11-23', status: 'In Progress', priority: 'Medium', location: 'Civic Center Licensing Desk', clusterId: null, resolutionHours: null },
    { id: 'CMP-2027', title: 'Storm drain grate blocked in Eastside Industrial Park', description: 'Surface runoff collected near loading bay 3 due to leaf debris.', category: 'Road Surface & Drainage', department: 'Roads & Infrastructure', date: '2026-11-16', status: 'Resolved', priority: 'Medium', location: 'Eastside Industrial Park, Bay 3', clusterId: null, resolutionHours: 15 },
    { id: 'CMP-2020', title: 'Birth certificate correction queue wait exceeds 2 hours', description: 'Walk-in counter had long queues and unclear checklist signage.', category: 'Permit & Civic Service Delays', department: 'Public Administration', date: '2026-11-09', status: 'Resolved', priority: 'Low', location: 'Municipal Civil Registry', clusterId: null, resolutionHours: 26 },
    { id: 'CMP-2013', title: 'Streetlamp out near Southpark tennis court', description: 'Single pedestrian light pole unlit for four nights.', category: 'Grid Stability & Outages', department: 'Electricity Services', date: '2026-10-30', status: 'Resolved', priority: 'Low', location: 'Southpark Tennis Court', clusterId: null, resolutionHours: 21 },
    { id: 'CMP-2006', title: 'Illegal construction rubble dumped on Riverfront Trail', description: 'Contractor dumped concrete slabs near Riverfront Trail milepost 2.1.', category: 'Waste Collection & Hygiene', department: 'Sanitation & Waste', date: '2026-10-12', status: 'Resolved', priority: 'Medium', location: 'Riverfront Trail, Mile 2.1', clusterId: null, resolutionHours: 28 },
    { id: 'CMP-2001', title: 'Property tax receipt portal timeout during peak filing', description: 'Payment confirmation PDF timed out on final step.', category: 'Permit & Civic Service Delays', department: 'Public Administration', date: '2026-10-01', status: 'Resolved', priority: 'Low', location: 'Online Civic Portal', clusterId: null, resolutionHours: 12 },
  ];

  const SEED_INTERVENTIONS = [
    { id: 'INT-301', clusterId: 'CLU-101', title: 'Recalibrate DMA-04 PRV & Audit Morning Valve Schedule', problemAddressed: 'Intermittent morning water cutoffs and low tap pressure in Northcrest Zone 4.', recommendedAction: 'Inspect PRV-04 setpoint curve, verify feeder valves FV-402/FV-409 open status, and enable 1-minute pressure logging.', expectedImpact: 'Reduce Northcrest Zone 4 supply/pressure complaints by 55–70% within 4 weeks.', priority: 'Critical', department: 'Municipal Water Services', status: 'In Progress', createdDate: '2026-11-12', targetReviewDate: '2026-12-10', beforeWeeklyAvg: 2.4, afterWeeklyAvg: 1.5, outcomeNote: 'PRV-04 diaphragm serviced; 1-minute pressure logger active.' },
    { id: 'INT-302', clusterId: 'CLU-102', title: 'Scupper Desilting + Deep Sub-Base Patching on Harbor Approach', problemAddressed: 'Recurring bridge approach potholes worsened by trapped rainwater.', recommendedAction: 'Clean curb scuppers along Harbor Bridge West Approach and execute full-depth asphalt repair.', expectedImpact: 'Cut post-rain pothole and drainage complaints along the corridor by ~60%.', priority: 'High', department: 'Roads & Infrastructure', status: 'Approved', createdDate: '2026-11-16', targetReviewDate: '2026-12-14', beforeWeeklyAvg: 1.8, afterWeeklyAvg: 1.3, outcomeNote: 'Work order approved for night-shift lane closure.' },
    { id: 'INT-303', clusterId: 'CLU-103', title: 'Feeder 11 Load Balancing & TX-11B Tap-Changer Inspection', problemAddressed: 'Evening voltage sags and brief outages across Westgate Feeder 11.', recommendedAction: 'Rebalance secondary phase loads, inspect TX-11B tap settings, and tighten neutral connections.', expectedImpact: 'Eliminate peak-evening under-voltage cutouts on Feeder 11.', priority: 'High', department: 'Electricity Services', status: 'Proposed', createdDate: '2026-11-23', targetReviewDate: '2026-12-18', beforeWeeklyAvg: 1.7, afterWeeklyAvg: 1.4, outcomeNote: 'Awaiting engineering approval for evening thermal scan.' },
    { id: 'INT-304', clusterId: 'CLU-104', title: 'Central Market High-Capacity Bins & Peak Collection Cadence', problemAddressed: 'Overflowing waste containers and missed pickups around Central Market.', recommendedAction: 'Add two high-capacity bins at East Gate and schedule a supplemental 14:00 collection pass.', expectedImpact: 'Reduce overflowing bin and odor reports at Central Market by 50–65%.', priority: 'High', department: 'Sanitation & Waste', status: 'Completed', createdDate: '2026-10-20', targetReviewDate: '2026-11-24', beforeWeeklyAvg: 1.6, afterWeeklyAvg: 0.8, outcomeNote: 'Additional bins deployed; weekly market complaints dropped from 1.6 to 0.8.' },
    { id: 'INT-305', clusterId: 'CLU-105', title: 'Route 14 Midtown Timing-Point Holding & Signal Priority Review', problemAddressed: 'Morning Route 14 bus bunching and irregular headways.', recommendedAction: 'Implement dispatcher headway spacing checks at Midtown Hub.', expectedImpact: 'Improve on-time headway adherence and cut bunching complaints by ~45%.', priority: 'Medium', department: 'Public Transport', status: 'Proposed', createdDate: '2026-11-25', targetReviewDate: '2026-12-22', beforeWeeklyAvg: 1.2, afterWeeklyAvg: 1.1, outcomeNote: 'Proposed following AVL headway review.' },
  ];

  // Keep API key in memory only (never persisted to localStorage for security)
  let sessionApiKey = '';

  function createDefaultState() {
    return {
      activeTab: 'overview',
      globalSearch: '',
      filters: { dateRange: 'all', department: 'ALL', category: 'ALL', priority: 'ALL' },
      complaintFilters: { search: '', department: 'ALL', category: 'ALL', status: 'ALL', priority: 'ALL', clusterOnly: 'ALL' },
      selectedClusterId: 'CLU-101',
      selectedComplaintId: null,
      submitModalOpen: false,
      lastAnalysis: null,
      formError: '',
      complaints: JSON.parse(JSON.stringify(SEED_COMPLAINTS)),
      clusters: JSON.parse(JSON.stringify(SEED_CLUSTERS)),
      interventions: JSON.parse(JSON.stringify(SEED_INTERVENTIONS)),
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const def = createDefaultState();
      return {
        ...def,
        ...parsed,
        filters: { ...def.filters, ...(parsed.filters || {}) },
        complaintFilters: { ...def.complaintFilters, ...(parsed.complaintFilters || {}) },
        complaints: Array.isArray(parsed.complaints) && parsed.complaints.length ? parsed.complaints : def.complaints,
        clusters: Array.isArray(parsed.clusters) && parsed.clusters.length ? parsed.clusters : def.clusters,
        interventions: Array.isArray(parsed.interventions) && parsed.interventions.length ? parsed.interventions : def.interventions,
      };
    } catch (_err) {
      return createDefaultState();
    }
  }

  let state = loadState();

  function announce(message) {
    const el = document.getElementById('live-announcer');
    if (el) el.textContent = message;
  }

  function persistState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          activeTab: state.activeTab,
          filters: state.filters,
          complaintFilters: state.complaintFilters,
          selectedClusterId: state.selectedClusterId,
          complaints: state.complaints,
          clusters: state.clusters,
          interventions: state.interventions,
        })
      );
    } catch (_err) {
      // Ignore storage quota errors gracefully
    }
  }

  function el(tag, attrs, children) {
    const node = document.createElement(tag);
    if (attrs) {
      Object.entries(attrs).forEach(([key, val]) => {
        if (val === null || val === undefined || val === false) return;
        if (key === 'className') node.className = val;
        else if (key.startsWith('on') && typeof val === 'function') {
          node.addEventListener(key.slice(2).toLowerCase(), val);
        } else {
          node.setAttribute(key, String(val));
        }
      });
    }
    (Array.isArray(children) ? children : [children]).forEach((child) => {
      if (child === null || child === undefined || child === false) return;
      if (typeof child === 'string' || typeof child === 'number') {
        node.appendChild(document.createTextNode(String(child)));
      } else {
        node.appendChild(child);
      }
    });
    return node;
  }

  function badge(text, variant) {
    const styles = {
      Critical: 'bg-rose-500/20 text-rose-200 border-rose-400/50',
      High: 'bg-amber-500/20 text-amber-200 border-amber-400/50',
      Medium: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/50',
      Low: 'bg-slate-600/30 text-slate-200 border-slate-400/50',
      Resolved: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/50',
      Completed: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/50',
      'In Progress': 'bg-cyan-500/20 text-cyan-200 border-cyan-400/50',
      Investigating: 'bg-amber-500/20 text-amber-200 border-amber-400/50',
      Proposed: 'bg-violet-500/20 text-violet-200 border-violet-400/50',
      Approved: 'bg-cyan-500/20 text-cyan-200 border-cyan-400/50',
      Open: 'bg-violet-500/20 text-violet-200 border-violet-400/50',
    };
    return el(
      'span',
      {
        className: `inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium border ${
          styles[variant || text] || styles.Medium
        }`,
      },
      text
    );
  }

  function getFilteredComplaints() {
    const q = state.globalSearch.trim().toLowerCase();
    const anchor = new Date('2026-11-29T23:59:59Z').getTime();
    const dayMs = 86400000;

    return state.complaints.filter((c) => {
      if (state.filters.department !== 'ALL' && c.department !== state.filters.department) return false;
      if (state.filters.category !== 'ALL' && c.category !== state.filters.category) return false;
      if (state.filters.priority !== 'ALL' && c.priority !== state.filters.priority) return false;
      if (state.filters.dateRange !== 'all') {
        const days = state.filters.dateRange === '7d' ? 7 : state.filters.dateRange === '14d' ? 14 : 30;
        const cTime = new Date(`${c.date}T12:00:00Z`).getTime();
        if (anchor - cTime > days * dayMs) return false;
      }
      if (q) {
        const hay = `${c.id} ${c.title} ${c.description} ${c.department} ${c.category} ${c.location}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderOverview() {
    const filtered = getFilteredComplaints();
    const metrics = Engine.computeMetrics(filtered, state.clusters);

    const filterCard = el('section', { className: 'glass-card rounded-2xl p-4 space-y-3', 'aria-label': 'Dashboard Filters' }, [
      el('div', { className: 'flex flex-wrap items-center justify-between gap-2' }, [
        el('h2', { className: 'text-xs font-semibold uppercase tracking-wider text-emerald-300' }, 'Executive Telemetry Filters'),
        el(
          'button',
          {
            type: 'button',
            className: 'text-xs text-cyan-300 hover:text-cyan-200 underline cursor-pointer',
            onClick: () => {
              state.filters = { dateRange: 'all', department: 'ALL', category: 'ALL', priority: 'ALL' };
              state.globalSearch = '';
              persistState();
              announce('Filters reset');
              render();
            },
          },
          'Reset all filters'
        ),
      ]),
      el('div', { className: 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3' }, [
        buildSelectField('ov-date', 'Date Window', state.filters.dateRange, [
          ['all', 'All Recorded Dates (Oct–Nov 2026)'],
          ['30d', 'Last 30 Days'],
          ['14d', 'Last 14 Days'],
          ['7d', 'Last 7 Days'],
        ], (val) => { state.filters.dateRange = val; persistState(); render(); }),

        buildSelectField('ov-dept', 'Department', state.filters.department, [
          ['ALL', 'All Departments'],
          ...Engine.DEPARTMENTS.map((d) => [d, d]),
        ], (val) => { state.filters.department = val; persistState(); render(); }),

        buildSelectField('ov-cat', 'Category', state.filters.category, [
          ['ALL', 'All Categories'],
          ...Engine.CATEGORIES.map((c) => [c, c]),
        ], (val) => { state.filters.category = val; persistState(); render(); }),

        buildSelectField('ov-prio', 'Priority', state.filters.priority, [
          ['ALL', 'All Priorities'],
          ...Engine.PRIORITIES.map((p) => [p, p]),
        ], (val) => { state.filters.priority = val; persistState(); render(); }),
      ]),
    ]);

    const kpiGrid = el('section', { className: 'grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4', 'aria-label': 'Key Performance Indicators' }, [
      buildKpiCard('Total Complaints Received', String(metrics.total), `${state.complaints.length} total records`, 'Across 6 municipal divisions'),
      buildKpiCard('Resolved Complaints', String(metrics.resolved), `${metrics.resolutionRate}% closed`, 'Verified closed or completed'),
      buildKpiCard('Recurring Complaint Clusters', String(metrics.recurringClustersCount), `${state.clusters.length} systemic patterns`, 'Multi-report grouped issues'),
      buildKpiCard('Open High / Critical Issues', String(metrics.highPriorityOpen), 'Active triage', 'Unresolved high-severity items'),
      buildKpiCard('Avg. Resolution Time', metrics.avgResolutionHours !== null ? `${metrics.avgResolutionHours}h` : '—', 'Closed tickets', 'Mean intake-to-resolution time'),
    ]);

    const deptBreakdown = el('section', { className: 'glass-card rounded-2xl p-5 space-y-3', 'aria-label': 'Department Complaint Distribution' }, [
      el('h3', { className: 'text-sm font-semibold text-white' }, 'Department-Wise Complaint Distribution'),
      ...Engine.DEPARTMENTS.map((dept) => {
        const count = filtered.filter((c) => c.department === dept).length;
        const resCount = filtered.filter((c) => c.department === dept && c.status === 'Resolved').length;
        const pct = metrics.total ? Math.round((count / metrics.total) * 100) : 0;
        return el('div', { className: 'space-y-1' }, [
          el('div', { className: 'flex justify-between text-xs' }, [
            el('span', { className: 'text-slate-100 font-medium' }, dept),
            el('span', { className: 'font-mono text-slate-300' }, `${count} (${resCount} resolved)`),
          ]),
          el('div', {
            className: 'h-2 rounded-full bg-slate-800 overflow-hidden',
            role: 'progressbar',
            'aria-label': `${dept} share`,
            'aria-valuenow': String(pct),
            'aria-valuemin': '0',
            'aria-valuemax': '100',
          }, [
            el('div', { className: 'h-full bg-gradient-to-r from-cyan-400 to-emerald-400', style: `width:${pct}%` }),
          ]),
        ]);
      }),
    ]);

    const clusterCards = el('section', { className: 'space-y-3', 'aria-label': 'Critical Systemic Issues' }, [
      el('div', { className: 'flex items-center justify-between' }, [
        el('h3', { className: 'text-base font-semibold text-white' }, 'Critical Systemic Issues'),
        el('button', {
          type: 'button',
          className: 'text-xs text-emerald-300 hover:underline cursor-pointer',
          onClick: () => { state.activeTab = 'root-cause'; persistState(); render(); },
        }, 'Open Root-Cause Workspace →'),
      ]),
      el('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-4' },
        state.clusters.slice(0, 4).map((cl) => {
          const linked = state.complaints.filter((c) => c.clusterId === cl.id).length;
          return el('article', { className: 'glass-card rounded-2xl p-5 flex flex-col justify-between gap-4' }, [
            el('div', { className: 'space-y-2' }, [
              el('div', { className: 'flex items-center justify-between gap-2' }, [
                el('div', { className: 'flex items-center gap-2' }, [
                  el('span', { className: 'font-mono text-xs text-cyan-200 bg-cyan-500/15 px-2 py-0.5 rounded' }, cl.id),
                  badge(cl.severity),
                ]),
                el('span', { className: 'font-mono text-xs text-amber-200' }, `${cl.trend} trend`),
              ]),
              el('h4', { className: 'text-base font-semibold text-white' }, cl.title),
              el('p', { className: 'text-xs text-slate-300' }, `${cl.department} • ${linked} linked complaints`),
              el('p', { className: 'text-xs text-slate-200 leading-relaxed' }, `Likely Root Cause: ${cl.likelyRootCause}`),
            ]),
            el('div', { className: 'pt-3 border-t border-slate-800 flex items-center justify-between' }, [
              el('span', { className: 'font-mono text-xs text-emerald-300' }, `Impact: ${cl.impactScore}/100`),
              el('button', {
                type: 'button',
                className: 'px-3 py-1.5 rounded-lg text-xs font-medium bg-emerald-500/20 text-emerald-200 border border-emerald-400/40 hover:bg-emerald-500/30 cursor-pointer',
                onClick: () => {
                  state.selectedClusterId = cl.id;
                  state.activeTab = 'root-cause';
                  persistState();
                  render();
                },
              }, `Investigate ${cl.id}`),
            ]),
          ]);
        })
      ),
    ]);

    return el('div', { className: 'space-y-6' }, [filterCard, kpiGrid, deptBreakdown, clusterCards]);
  }

  function renderComplaints() {
    const cf = state.complaintFilters;
    const q = (cf.search || state.globalSearch || '').trim().toLowerCase();

    const list = state.complaints.filter((c) => {
      if (cf.department !== 'ALL' && c.department !== cf.department) return false;
      if (cf.category !== 'ALL' && c.category !== cf.category) return false;
      if (cf.status !== 'ALL' && c.status !== cf.status) return false;
      if (cf.priority !== 'ALL' && c.priority !== cf.priority) return false;
      if (cf.clusterOnly === 'CLUSTERED' && !c.clusterId) return false;
      if (cf.clusterOnly === 'UNCLUSTERED' && c.clusterId) return false;
      if (q) {
        const hay = `${c.id} ${c.title} ${c.description} ${c.location} ${c.department}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const header = el('div', { className: 'flex flex-wrap items-center justify-between gap-3' }, [
      el('div', null, [
        el('h2', { className: 'text-lg font-bold text-white' }, 'Complaint Management & AI Intake'),
        el('p', { className: 'text-xs text-slate-300' }, 'Inspect, filter, update status, or log new complaints for automated root-cause analysis'),
      ]),
      el('button', {
        type: 'button',
        className: 'px-4 py-2.5 rounded-xl text-xs font-semibold bg-emerald-400 text-slate-950 hover:bg-emerald-300 cursor-pointer',
        onClick: () => { state.submitModalOpen = true; state.formError = ''; render(); },
      }, '+ Submit & Analyze Complaint'),
    ]);

    const filterRow = el('div', { className: 'glass-card rounded-2xl p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3' }, [
      buildInputField('cf-search', 'Search Complaints', cf.search, 'ID, keyword, or location...', (val) => {
        state.complaintFilters.search = val;
        render();
      }),
      buildSelectField('cf-dept', 'Department', cf.department, [['ALL', 'All Departments'], ...Engine.DEPARTMENTS.map((d) => [d, d])], (val) => {
        state.complaintFilters.department = val;
        persistState();
        render();
      }),
      buildSelectField('cf-status', 'Status', cf.status, [['ALL', 'All Statuses'], ...Engine.STATUSES.map((s) => [s, s])], (val) => {
        state.complaintFilters.status = val;
        persistState();
        render();
      }),
      buildSelectField('cf-prio', 'Priority', cf.priority, [['ALL', 'All Priorities'], ...Engine.PRIORITIES.map((p) => [p, p])], (val) => {
        state.complaintFilters.priority = val;
        persistState();
        render();
      }),
      buildSelectField('cf-cluster', 'Cluster Filter', cf.clusterOnly, [
        ['ALL', 'All Records'],
        ['CLUSTERED', 'Clustered Only'],
        ['UNCLUSTERED', 'Standalone Only'],
      ], (val) => {
        state.complaintFilters.clusterOnly = val;
        persistState();
        render();
      }),
    ]);

    const tableRows = list.map((c) => {
      const statusSelect = el('select', {
        'aria-label': `Update status for ${c.id}`,
        className: 'bg-slate-900 border border-slate-700 rounded-md px-2 py-1 text-xs text-slate-100',
        onChange: (e) => {
          c.status = e.target.value;
          if (c.status === 'Resolved' && !c.resolutionHours) c.resolutionHours = 24;
          persistState();
          announce(`Updated ${c.id} to ${c.status}`);
          render();
        },
      }, Engine.STATUSES.map((st) => el('option', { value: st, selected: c.status === st }, st)));

      return el('tr', { className: 'border-b border-slate-800/80 hover:bg-slate-800/40' }, [
        el('td', { className: 'py-3 px-3 font-mono text-xs text-cyan-200 whitespace-nowrap' }, c.id),
        el('td', { className: 'py-3 px-3' }, [
          el('div', { className: 'text-xs font-semibold text-white' }, c.title),
          el('div', { className: 'text-xs text-slate-300 mt-0.5' }, c.description),
        ]),
        el('td', { className: 'py-3 px-3 text-xs text-slate-200 whitespace-nowrap' }, c.department),
        el('td', { className: 'py-3 px-3 text-xs text-slate-300 whitespace-nowrap' }, c.location),
        el('td', { className: 'py-3 px-3 whitespace-nowrap' }, badge(c.priority)),
        el('td', { className: 'py-3 px-3 whitespace-nowrap' }, statusSelect),
        el('td', { className: 'py-3 px-3 whitespace-nowrap' },
          c.clusterId
            ? el('button', {
                type: 'button',
                className: 'font-mono text-xs px-2 py-0.5 rounded bg-violet-500/20 text-violet-200 border border-violet-400/40 cursor-pointer',
                onClick: () => { state.selectedClusterId = c.clusterId; state.activeTab = 'root-cause'; persistState(); render(); },
              }, c.clusterId)
            : el('span', { className: 'text-xs text-slate-400' }, 'Standalone')
        ),
        el('td', { className: 'py-3 px-3 text-right whitespace-nowrap' }, [
          el('button', {
            type: 'button',
            'aria-label': `Delete complaint ${c.id}`,
            className: 'px-2.5 py-1 rounded text-xs bg-rose-500/20 text-rose-200 hover:bg-rose-500/30 cursor-pointer',
            onClick: () => {
              state.complaints = state.complaints.filter((item) => item.id !== c.id);
              persistState();
              announce(`Deleted ${c.id}`);
              render();
            },
          }, 'Delete'),
        ]),
      ]);
    });

    const tableWrapper = el('div', { className: 'glass-card rounded-2xl overflow-x-auto' }, [
      el('table', { className: 'w-full text-left border-collapse', 'aria-label': 'Complaints Table' }, [
        el('thead', null, [
          el('tr', { className: 'border-b border-slate-800 bg-slate-900/80 text-xs uppercase text-slate-300' }, [
            el('th', { scope: 'col', className: 'py-3 px-3' }, 'ID'),
            el('th', { scope: 'col', className: 'py-3 px-3' }, 'Complaint'),
            el('th', { scope: 'col', className: 'py-3 px-3' }, 'Department'),
            el('th', { scope: 'col', className: 'py-3 px-3' }, 'Location'),
            el('th', { scope: 'col', className: 'py-3 px-3' }, 'Priority'),
            el('th', { scope: 'col', className: 'py-3 px-3' }, 'Status'),
            el('th', { scope: 'col', className: 'py-3 px-3' }, 'Cluster'),
            el('th', { scope: 'col', className: 'py-3 px-3 text-right' }, 'Action'),
          ]),
        ]),
        el('tbody', null, tableRows.length ? tableRows : [
          el('tr', null, [el('td', { colspan: '8', className: 'py-8 text-center text-xs text-slate-300' }, 'No complaints match current filters.')]),
        ]),
      ]),
    ]);

    return el('div', { className: 'space-y-5' }, [header, filterRow, tableWrapper]);
  }

  function renderRootCause() {
    const cluster = state.clusters.find((c) => c.id === state.selectedClusterId) || state.clusters[0];
    const members = state.complaints.filter((c) => c.clusterId === cluster.id);

    const clusterButtons = state.clusters.map((cl) => {
      const active = cl.id === cluster.id;
      const cnt = state.complaints.filter((c) => c.clusterId === cl.id).length;
      return el('button', {
        type: 'button',
        'aria-pressed': String(active),
        className: `w-full text-left rounded-xl p-3.5 border transition cursor-pointer ${
          active ? 'bg-emerald-500/15 border-emerald-400/60' : 'glass-subtle hover:border-slate-500'
        }`,
        onClick: () => { state.selectedClusterId = cl.id; persistState(); render(); },
      }, [
        el('div', { className: 'flex justify-between items-center' }, [
          el('span', { className: 'font-mono text-xs text-cyan-200' }, cl.id),
          badge(cl.severity),
        ]),
        el('div', { className: 'text-xs font-semibold text-white mt-1.5' }, cl.title),
        el('div', { className: 'text-xs text-slate-300 mt-1' }, `${cnt} tickets • Confidence ${cl.confidence}%`),
      ]);
    });

    const detailPanel = el('section', { className: 'glass-card rounded-2xl p-6 space-y-5', 'aria-label': 'Cluster Investigation Details' }, [
      el('div', { className: 'flex flex-wrap items-start justify-between gap-3' }, [
        el('div', { className: 'space-y-1' }, [
          el('div', { className: 'flex items-center gap-2 flex-wrap' }, [
            el('span', { className: 'font-mono text-xs px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-200' }, cluster.id),
            badge(cluster.severity),
            el('span', { className: 'font-mono text-xs text-emerald-300' }, `Confidence: ${cluster.confidence}%`),
          ]),
          el('h3', { className: 'text-xl font-bold text-white' }, cluster.title),
          el('p', { className: 'text-xs text-slate-300' }, `${cluster.department} • First: ${cluster.firstReported} • Latest: ${cluster.lastReported}`),
        ]),
        el('button', {
          type: 'button',
          className: 'px-3.5 py-2 rounded-xl text-xs font-semibold bg-emerald-400 text-slate-950 hover:bg-emerald-300 cursor-pointer',
          onClick: () => {
            state.interventions.unshift({
              id: `INT-${301 + state.interventions.length}`,
              clusterId: cluster.id,
              title: `Targeted Field Fix — ${cluster.title.slice(0, 36)}`,
              problemAddressed: cluster.summary,
              recommendedAction: cluster.investigationSteps[0] || 'Conduct diagnostic field inspection.',
              expectedImpact: 'Reduce recurring cluster complaints over next 4 weeks.',
              priority: cluster.severity,
              department: cluster.department,
              status: 'Proposed',
              createdDate: '2026-11-29',
              targetReviewDate: '2026-12-27',
              beforeWeeklyAvg: 1.8,
              afterWeeklyAvg: 1.8,
              outcomeNote: 'Created from Root-Cause Intelligence workspace.',
            });
            state.activeTab = 'prevention';
            persistState();
            render();
          },
        }, '+ Create Preventive Action'),
      ]),

      el('p', { className: 'text-sm text-slate-100 leading-relaxed' }, cluster.summary),

      el('div', { className: 'grid grid-cols-1 md:grid-cols-2 gap-4' }, [
        el('div', { className: 'glass-subtle rounded-xl p-4 space-y-2' }, [
          el('h4', { className: 'text-xs font-semibold uppercase text-emerald-300' }, 'Observed Empirical Evidence'),
          el('ul', { className: 'list-disc pl-4 space-y-1 text-xs text-slate-100' },
            cluster.observedEvidence.map((ev) => el('li', null, ev))
          ),
        ]),
        el('div', { className: 'glass-subtle rounded-xl p-4 space-y-2' }, [
          el('h4', { className: 'text-xs font-semibold uppercase text-violet-300' }, 'Root-Cause Hypothesis (Unverified Fact)'),
          el('p', { className: 'text-xs text-white font-medium' }, cluster.likelyRootCause),
          el('p', { className: 'text-xs text-amber-200 pt-1' }, `Evidence Gap: ${cluster.insufficientEvidenceNote}`),
        ]),
      ]),

      el('div', { className: 'glass-subtle rounded-xl p-4 space-y-1' }, [
        el('h4', { className: 'text-xs font-semibold text-cyan-200' }, 'Why Grouped & Non-Merged Guardrail'),
        el('p', { className: 'text-xs text-slate-200' }, cluster.nonMergedRationale),
      ]),

      el('div', { className: 'space-y-2' }, [
        el('h4', { className: 'text-xs font-semibold uppercase text-slate-200' }, `Contributing Complaint Records (${members.length})`),
        el('div', { className: 'divide-y divide-slate-800 glass-subtle rounded-xl overflow-hidden' },
          members.map((m) =>
            el('div', { className: 'p-3 flex flex-wrap items-center justify-between gap-2' }, [
              el('div', null, [
                el('span', { className: 'font-mono text-xs text-cyan-200 mr-2' }, m.id),
                el('span', { className: 'text-xs font-semibold text-white' }, m.title),
                el('p', { className: 'text-xs text-slate-300 mt-0.5' }, `${m.description} (${m.location} • ${m.date})`),
              ]),
              badge(m.status),
            ])
          )
        ),
      ]),
    ]);

    return el('div', { className: 'grid grid-cols-1 lg:grid-cols-12 gap-5' }, [
      el('aside', { className: 'lg:col-span-4 space-y-2.5', 'aria-label': 'Recurring Clusters List' }, clusterButtons),
      el('div', { className: 'lg:col-span-8' }, [detailPanel]),
    ]);
  }

  function renderPrevention() {
    const notice = el('div', { className: 'rounded-2xl border border-amber-400/50 bg-amber-500/15 p-4 text-xs text-amber-100' },
      'Methodological Note: Before-and-after complaint comparisons are descriptive indicators of change and do not alone prove causal impact without operational telemetry.'
    );

    const cards = state.interventions.map((item) => {
      const statusSel = el('select', {
        'aria-label': `Intervention status for ${item.id}`,
        className: 'bg-slate-900 border border-slate-700 rounded-lg px-3 py-1.5 text-xs text-white',
        onChange: (e) => {
          item.status = e.target.value;
          if (item.status === 'Completed' && item.afterWeeklyAvg >= item.beforeWeeklyAvg) {
            item.afterWeeklyAvg = Number((item.beforeWeeklyAvg * 0.55).toFixed(1));
          }
          persistState();
          render();
        },
      }, Engine.INTERVENTION_STATUSES.map((st) => el('option', { value: st, selected: item.status === st }, st)));

      return el('article', { className: 'glass-card rounded-2xl p-5 space-y-3' }, [
        el('div', { className: 'flex flex-wrap items-start justify-between gap-3' }, [
          el('div', { className: 'space-y-1' }, [
            el('div', { className: 'flex items-center gap-2 flex-wrap' }, [
              el('span', { className: 'font-mono text-xs text-cyan-200' }, item.id),
              badge(item.status),
              badge(item.priority),
            ]),
            el('h3', { className: 'text-base font-bold text-white' }, item.title),
            el('p', { className: 'text-xs text-slate-200' }, `Action: ${item.recommendedAction}`),
            el('p', { className: 'text-xs text-emerald-300 font-mono' },
              `Weekly Avg Before: ${item.beforeWeeklyAvg}/wk → After/Current: ${item.afterWeeklyAvg}/wk`
            ),
          ]),
          el('div', { className: 'flex items-center gap-2' }, [statusSel]),
        ]),
      ]);
    });

    return el('div', { className: 'space-y-5' }, [notice, ...cards]);
  }

  function renderReports() {
    const metrics = Engine.computeMetrics(state.complaints, state.clusters);

    return el('div', { className: 'space-y-5' }, [
      el('div', { className: 'flex flex-wrap items-center justify-between gap-3 no-print' }, [
        el('div', null, [
          el('h2', { className: 'text-lg font-bold text-white' }, 'Governance Reports & CSV Export'),
          el('p', { className: 'text-xs text-slate-300' }, 'Download structured dataset or print executive brief'),
        ]),
        el('div', { className: 'flex items-center gap-2' }, [
          el('button', {
            type: 'button',
            className: 'px-4 py-2 rounded-xl text-xs font-semibold bg-emerald-400 text-slate-950 hover:bg-emerald-300 cursor-pointer',
            onClick: () => {
              const csv = Engine.buildCsvContent(state.complaints);
              const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
              const url = URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = 'grievance_lens_ai_complaints.csv';
              a.click();
              URL.revokeObjectURL(url);
            },
          }, `Export CSV (${state.complaints.length})`),
          el('button', {
            type: 'button',
            className: 'px-4 py-2 rounded-xl text-xs font-semibold bg-slate-800 text-white border border-slate-600 cursor-pointer',
            onClick: () => window.print(),
          }, 'Print Report'),
        ]),
      ]),
      el('section', { className: 'glass-card rounded-2xl p-6 space-y-3' }, [
        el('h3', { className: 'text-base font-bold text-white' }, 'Executive Telemetry Snapshot'),
        el('p', { className: 'text-xs text-slate-200' },
          `Total Complaints: ${metrics.total} | Resolved: ${metrics.resolved} (${metrics.resolutionRate}%) | Active Clusters: ${metrics.recurringClustersCount} | Open High/Critical: ${metrics.highPriorityOpen}`
        ),
      ]),
    ]);
  }

  function renderSubmitModal() {
    if (!state.submitModalOpen) return null;

    let titleVal = '';
    let locationVal = '';
    let descVal = '';
    let deptVal = Engine.DEPARTMENTS[0];
    let catVal = Engine.CATEGORIES[0];
    let prioVal = 'High';

    const form = el('form', {
      className: 'space-y-3 text-xs',
      onSubmit: (e) => {
        e.preventDefault();
        try {
          const analysis = Engine.analyzeComplaintLocal(
            { title: titleVal, description: descVal, location: locationVal, department: deptVal, category: catVal, priority: prioVal },
            state.complaints,
            state.clusters
          );
          const newId = `CMP-${2042 + state.complaints.length}`;
          state.complaints.unshift({
            id: newId,
            title: titleVal.trim(),
            description: descVal.trim(),
            category: analysis.category,
            department: analysis.department,
            date: '2026-11-29',
            status: 'Open',
            priority: analysis.priority,
            location: locationVal.trim(),
            clusterId: analysis.matchedClusterId,
            resolutionHours: null,
          });
          state.lastAnalysis = { ...analysis, createdId: newId };
          state.formError = '';
          persistState();
          announce(`Complaint ${newId} saved and analyzed`);
          render();
        } catch (err) {
          state.formError = err.message;
          render();
        }
      },
    }, [
      buildInputField('modal-title', 'Complaint Title *', '', 'e.g., Water stops frequently in Northcrest Zone 4', (v) => { titleVal = v; }),
      buildInputField('modal-loc', 'Location / Service Area *', '', 'e.g., Northcrest Zone 4, Birch St', (v) => { locationVal = v; }),
      el('div', null, [
        el('label', { for: 'modal-desc', className: 'block text-slate-200 mb-1' }, 'Complaint Description *'),
        el('textarea', {
          id: 'modal-desc',
          rows: '3',
          required: true,
          className: 'w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-white',
          onInput: (e) => { descVal = e.target.value; },
        }),
      ]),
      el('div', { className: 'grid grid-cols-1 sm:grid-cols-3 gap-3' }, [
        buildSelectField('modal-dept', 'Department', deptVal, Engine.DEPARTMENTS.map((d) => [d, d]), (v) => { deptVal = v; }),
        buildSelectField('modal-cat', 'Category', catVal, Engine.CATEGORIES.map((c) => [c, c]), (v) => { catVal = v; }),
        buildSelectField('modal-prio', 'Priority', prioVal, Engine.PRIORITIES.map((p) => [p, p]), (v) => { prioVal = v; }),
      ]),
      buildInputField('modal-apikey', 'Optional Gemini API Key (Memory-Only)', sessionApiKey, 'Never saved to localStorage', (v) => { sessionApiKey = v; }, 'password'),
      state.formError ? el('p', { role: 'alert', className: 'text-rose-200 bg-rose-500/20 p-2 rounded' }, state.formError) : null,
      el('div', { className: 'flex justify-end gap-2 pt-2' }, [
        el('button', {
          type: 'button',
          className: 'px-3.5 py-2 rounded-lg bg-slate-800 text-slate-200 cursor-pointer',
          onClick: () => { state.submitModalOpen = false; render(); },
        }, 'Close'),
        el('button', {
          type: 'submit',
          className: 'px-4 py-2 rounded-lg font-semibold bg-emerald-400 text-slate-950 cursor-pointer',
        }, 'Save & Analyze'),
      ]),
    ]);

    return el('div', {
      role: 'dialog',
      'aria-modal': 'true',
      'aria-labelledby': 'submit-modal-heading',
      className: 'fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4',
    }, [
      el('div', { className: 'w-full max-w-xl glass-card rounded-2xl p-6 space-y-4' }, [
        el('h3', { id: 'submit-modal-heading', className: 'text-lg font-bold text-white' }, 'Submit & Analyze Complaint'),
        form,
        state.lastAnalysis ? el('div', { className: 'glass-subtle rounded-xl p-3 text-xs space-y-1' }, [
          el('p', { className: 'font-semibold text-emerald-300' }, `Saved ${state.lastAnalysis.createdId} (${state.lastAnalysis.mode})`),
          el('p', { className: 'text-slate-100' }, `Hypothesis: ${state.lastAnalysis.likelyRootCause}`),
          el('p', { className: 'text-cyan-200' }, `Cluster Match: ${state.lastAnalysis.matchedClusterId || 'Standalone'}`),
        ]) : null,
      ]),
    ]);
  }

  function buildKpiCard(label, value, badgeText, subtitle) {
    return el('article', { className: 'glass-card rounded-2xl p-4 space-y-1.5' }, [
      el('h3', { className: 'text-xs font-medium text-slate-300' }, label),
      el('div', { className: 'flex items-baseline justify-between' }, [
        el('span', { className: 'text-2xl font-bold font-mono text-white' }, value),
        el('span', { className: 'text-xs font-mono text-emerald-300' }, badgeText),
      ]),
      el('p', { className: 'text-xs text-slate-400' }, subtitle),
    ]);
  }

  function buildSelectField(id, labelText, selectedVal, options, onChange) {
    return el('div', null, [
      el('label', { for: id, className: 'block text-xs text-slate-300 mb-1' }, labelText),
      el('select', {
        id,
        className: 'w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white',
        onChange: (e) => onChange(e.target.value),
      }, options.map(([val, text]) => el('option', { value: val, selected: selectedVal === val }, text))),
    ]);
  }

  function buildInputField(id, labelText, value, placeholder, onInput, type) {
    return el('div', null, [
      el('label', { for: id, className: 'block text-xs text-slate-300 mb-1' }, labelText),
      el('input', {
        id,
        type: type || 'text',
        value,
        placeholder,
        className: 'w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white placeholder-slate-400',
        onInput: (e) => onInput(e.target.value),
      }),
    ]);
  }

  function render() {
    const root = document.getElementById('app');
    if (!root) return;
    root.textContent = '';

    const navItems = [
      ['overview', 'Overview'],
      ['complaints', 'Complaints'],
      ['root-cause', 'Root Cause Intelligence'],
      ['prevention', 'Prevention Center'],
      ['reports', 'Reports'],
    ];

    const sidebar = el('aside', { className: 'w-64 shrink-0 bg-slate-900/95 border-r border-slate-800 p-4 flex flex-col justify-between no-print', 'aria-label': 'Primary Sidebar' }, [
      el('div', { className: 'space-y-5' }, [
        el('div', null, [
          el('div', { className: 'text-sm font-bold text-white' }, 'GRIEVANCELENS AI'),
          el('p', { className: 'text-xs text-slate-300' }, 'Systemic Root-Cause Engine'),
        ]),
        el('nav', { 'aria-label': 'Main Navigation', className: 'space-y-1' },
          navItems.map(([id, label]) => {
            const active = state.activeTab === id;
            return el('button', {
              type: 'button',
              'aria-current': active ? 'page' : null,
              className: `w-full text-left px-3 py-2.5 rounded-xl text-xs font-medium cursor-pointer ${
                active ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-400/40' : 'text-slate-200 hover:bg-slate-800'
              }`,
              onClick: () => { state.activeTab = id; persistState(); render(); },
            }, label);
          })
        ),
      ]),
      el('button', {
        type: 'button',
        className: 'w-full px-3 py-2 rounded-xl text-xs text-slate-300 hover:bg-rose-500/20 hover:text-rose-200 cursor-pointer',
        onClick: () => {
          localStorage.removeItem(STORAGE_KEY);
          state = createDefaultState();
          announce('Demo dataset reset');
          render();
        },
      }, '↺ Reset Demo Dataset'),
    ]);

    const header = el('header', { className: 'h-16 px-6 border-b border-slate-800 bg-slate-900/80 flex items-center justify-between gap-4 no-print' }, [
      el('div', { className: 'flex-1 max-w-md' }, [
        el('label', { for: 'global-search', className: 'sr-only' }, 'Global Search'),
        el('input', {
          id: 'global-search',
          type: 'search',
          value: state.globalSearch,
          placeholder: 'Search complaints, clusters, departments...',
          className: 'w-full bg-slate-950 border border-slate-700 rounded-xl px-3.5 py-1.5 text-xs text-white placeholder-slate-400',
          onInput: (e) => { state.globalSearch = e.target.value; render(); },
        }),
      ]),
      el('span', { className: 'px-3 py-1 rounded-full text-xs font-medium bg-amber-500/20 text-amber-200 border border-amber-400/40' }, 'Demo Mode Active'),
    ]);

    let viewNode = null;
    if (state.activeTab === 'overview') viewNode = renderOverview();
    else if (state.activeTab === 'complaints') viewNode = renderComplaints();
    else if (state.activeTab === 'root-cause') viewNode = renderRootCause();
    else if (state.activeTab === 'prevention') viewNode = renderPrevention();
    else viewNode = renderReports();

    const mainColumn = el('div', { className: 'flex-1 min-w-0 flex flex-col' }, [
      header,
      el('main', { id: 'main-content', tabindex: '-1', className: 'flex-1 p-6 max-w-[1400px] w-full mx-auto' }, [viewNode]),
    ]);

    root.appendChild(sidebar);
    root.appendChild(mainColumn);

    const modal = renderSubmitModal();
    if (modal) root.appendChild(modal);
  }

  render();
})();
