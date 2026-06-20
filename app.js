// Central Data Model State
const state = {
  activeSupplierIndex: 0,
  activeSkuIndex: 0,
  
  suppliers: [
    {
      name: "Mithila Makhana Farms",
      location: "Darbhanga, Bihar",
      contact: "Ramesh Mishra (+91-98765-43210)",
      fssai: "Yes",
      gst: "Yes",
      moq: 500,
      costPerKg: 380,
      packagingCost: 8,
      freightCost: 15,
      leadTime: 10,
      capacity: 5000,
      qualityRating: 4.8,
      paymentTerms: "30% Advance, 70% Delivery",
      notes: "Premium organic grade, reliable supply chain."
    },
    {
      name: "Patna Agri-Processing Corp",
      location: "Patna, Bihar",
      contact: "Anil Sinha (+91-99887-76655)",
      fssai: "Yes",
      gst: "Yes",
      moq: 1000,
      costPerKg: 350,
      packagingCost: 10,
      freightCost: 18,
      leadTime: 15,
      capacity: 8000,
      qualityRating: 4.2,
      paymentTerms: "100% Cash on Delivery",
      notes: "Low cost, but packaging cost is slightly higher."
    },
    {
      name: "Kosi River Foxnut Co",
      location: "Saharsa, Bihar",
      contact: "Vijay Yadav (+91-91234-56789)",
      fssai: "Yes",
      gst: "No",
      moq: 300,
      costPerKg: 400,
      packagingCost: 6,
      freightCost: 12,
      leadTime: 8,
      capacity: 3000,
      qualityRating: 4.5,
      paymentTerms: "50% Advance, 50% Net-15",
      notes: "Quick lead time, GST compliance currently unavailable."
    }
  ],
  
  skus: [
    {
      name: "Classic Himalayan Salt",
      weight: 100, // in grams
      packagingCost: 7.50, // pouch/box packaging override
      labelCost: 2.00,
      barcodeCost: 0.50,
      freightCost: 3.50,
      warehousingCost: 1.50,
      miscCost: 1.00
    },
    {
      name: "Tangy Tomato Zing",
      weight: 100,
      packagingCost: 8.00,
      labelCost: 2.00,
      barcodeCost: 0.50,
      freightCost: 3.50,
      warehousingCost: 1.50,
      miscCost: 1.20
    },
    {
      name: "Sour Cream & Onion",
      weight: 100,
      packagingCost: 8.50,
      labelCost: 2.00,
      barcodeCost: 0.50,
      freightCost: 3.50,
      warehousingCost: 1.50,
      miscCost: 1.50
    },
    {
      name: "Royal Pudina Masala",
      weight: 100,
      packagingCost: 8.00,
      labelCost: 2.00,
      barcodeCost: 0.50,
      freightCost: 3.50,
      warehousingCost: 1.50,
      miscCost: 1.10
    }
  ],
  
  amazon: {
    mrp: 250,
    sellingPrice: 199,
    referralFeePct: 12,
    fulfillmentFee: 35,
    shippingCost: 40,
    returnPct: 8,
    advertisingSpend: 25000,
    unitsSold: 1000,
    packagingCost: 10
  },
  
  qcommerce: {
    channels: ['Zepto', 'Blinkit', 'Instamart', 'BigBasket'],
    mrp: [250, 250, 250, 250],
    tradeMarginPct: [25, 27, 28, 22],
    listingFees: [2.50, 3.00, 2.00, 4.00],
    marketingFeesPct: [5, 6, 5, 4],
    logisticsCost: [5.00, 6.00, 5.00, 8.00],
    warehousingCost: [2.00, 2.50, 2.00, 3.00],
    promoDiscountPct: [10, 12, 10, 8]
  },
  
  retail: {
    mrp: 250,
    distributorMarginPct: 12,
    retailerMarginPct: 20,
    schemePct: 5,
    salesTeamCost: 12,
    transportationCost: 8,
    volume: 3000
  },
  
  inventory: [
    { forecast: 1200, safetyStockDays: 10, actualStock: 600 },
    { forecast: 1000, safetyStockDays: 10, actualStock: 250 },
    { forecast: 800, safetyStockDays: 10, actualStock: 500 },
    { forecast: 900, safetyStockDays: 10, actualStock: 150 }
  ],
  
  workingCapital: {
    customerCreditDays: 45,
    supplierCreditDays: 30,
    monthlySalesOverride: 1500000
  },
  
  breakeven: {
    salaries: 120000,
    rent: 45000,
    compliance: 15000,
    marketing: 80000,
    software: 10000,
    misc: 20000
  },
  
  projections: {
    startRevenue: 1000000,
    growthY1: 5,
    growthY2: 4,
    growthY3: 3,
    grossMarginPct: 45,
    netMarginPct: 15
  },
  
  goalTracker: {
    asp: 199,
    netMarginPct: 15
  }
};

// Global Chart References
let charts = {};

// Number Formatters
const formatINR = (val) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(val);
};

const formatDecimal = (val, dec = 2) => {
  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: dec,
    minimumFractionDigits: dec
  }).format(val);
};

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initGlobalSelectors();
  initSupplierSheetEvents();
  initSkuSheetEvents();
  initAmazonSheetEvents();
  initQCommerceEvents();
  initRetailEvents();
  initInventoryEvents();
  initCapitalEvents();
  initBreakEvenEvents();
  initProjectionsEvents();
  initTrackerEvents();
  
  // First calculations & chart drawings
  calculateAll();
});

// --- NAVIGATION ---
function initNavigation() {
  const menuItems = document.querySelectorAll('.menu-item');
  const sheets = document.querySelectorAll('.sheet');
  const headerTitle = document.getElementById('header-sheet-title');
  const headerSubtitle = document.getElementById('header-sheet-subtitle');
  
  const subtitles = {
    overview: 'Strategic overview and core brand metrics',
    decision: 'Strategic overview & executive summary of critical operations',
    suppliers: 'Compare raw finished packed Makhana suppliers based in Bihar',
    costing: 'Evaluate product landed bills of materials & manufacturing costs',
    amazon: 'Evaluate commissions, fulfillment fees, return risk, and advertising spend',
    qcommerce: 'Evaluate and compare margins across instant delivery platforms',
    retail: 'General trade supply chain and distributor margins modeling',
    inventory: 'Manage warehouse replenishment, lead times, and stock safety',
    capital: 'Determine funding cycle, payables, receivables, and cash reserves',
    breakeven: 'Evaluate operating fixed overheads vs contribution margins',
    projections: '3-year monthly financial projection model and cash flow indicators',
    tracker: 'Roadmap and requirements to hit ₹2 Crore cumulative net profits'
  };

  menuItems.forEach(item => {
    item.addEventListener('click', () => {
      menuItems.forEach(mi => mi.classList.remove('active'));
      sheets.forEach(sh => sh.classList.remove('active'));
      
      item.classList.add('active');
      const targetSheet = item.getAttribute('data-sheet');
      document.getElementById(`sheet-${targetSheet}`).classList.add('active');
      
      headerTitle.textContent = item.textContent.trim();
      headerSubtitle.textContent = subtitles[targetSheet] || '';
      
      // Re-trigger chart layouts when switching to Overview or Decision dashboards to render size properly
      if (targetSheet === 'overview') {
        renderOverviewCharts();
      } else if (targetSheet === 'decision') {
        renderDecisionCharts();
      }
    });
  });
}

// --- GLOBAL SELECTORS ---
function initGlobalSelectors() {
  const skuSelect = document.getElementById('global-sku-select');
  const supplierSelect = document.getElementById('global-supplier-select');
  
  // Populate SKUs
  skuSelect.innerHTML = '';
  state.skus.forEach((sku, idx) => {
    skuSelect.appendChild(new Option(`${sku.name} (${sku.weight}g)`, idx));
  });
  
  // Populate Suppliers
  supplierSelect.innerHTML = '';
  state.suppliers.forEach((sup, idx) => {
    supplierSelect.appendChild(new Option(`${sup.name} (${sup.location})`, idx));
  });
  
  // Listeners
  skuSelect.addEventListener('change', (e) => {
    state.activeSkuIndex = parseInt(e.target.value);
    calculateAll();
  });
  
  supplierSelect.addEventListener('change', (e) => {
    state.activeSupplierIndex = parseInt(e.target.value);
    calculateAll();
  });
}

function updateSelectorsUI() {
  document.getElementById('global-sku-select').value = state.activeSkuIndex;
  document.getElementById('global-supplier-select').value = state.activeSupplierIndex;
}

// --- CALCULATIONS ENGINE (DEPENDENCY ORDERED) ---
function calculateAll() {
  // 1. Calculate Supplier Scores
  calculateSuppliers();
  
  // 2. Calculate SKU Costing
  calculateProductCosting();
  
  // 3. Amazon profitability
  calculateAmazon();
  
  // 4. Quick commerce
  calculateQCommerce();
  
  // 5. Retail Distribution
  calculateRetail();
  
  // 6. Inventory levels
  calculateInventory();
  
  // 7. Working capital
  calculateWorkingCapital();
  
  // 8. Break-even thresholds
  calculateBreakEven();
  
  // 9. Financial Projections
  calculateProjections();
  
  // 10. Profit goal tracker
  calculateGoalTracker();
  
  // 11. Decision Dashboard
  calculateDecisionDashboard();
  
  // 12. Render views & charts
  renderOverviewKpis();
  
  const activeSheet = document.querySelector('.menu-item.active').getAttribute('data-sheet');
  if (activeSheet === 'overview') {
    renderOverviewCharts();
  } else if (activeSheet === 'decision') {
    renderDecisionCharts();
  }
  
  updateGlobalHealthBadge();
}

function updateGlobalHealthBadge() {
  const healthBadge = document.getElementById('global-profitability-badge');
  const avgNetMargin = getAverageBusinessMargin();
  
  if (avgNetMargin > 20) {
    healthBadge.className = 'header-badge';
    healthBadge.textContent = `Health: Highly Profitable (${formatDecimal(avgNetMargin, 1)}%)`;
  } else if (avgNetMargin >= 10) {
    healthBadge.className = 'header-badge warning';
    healthBadge.textContent = `Health: Moderate Margin (${formatDecimal(avgNetMargin, 1)}%)`;
  } else {
    healthBadge.className = 'header-badge warning';
    healthBadge.style.color = '#ef4444';
    healthBadge.style.backgroundColor = '#fee2e2';
    healthBadge.style.borderColor = 'rgba(239,68,68,0.2)';
    healthBadge.textContent = `Health: Underperforming (${formatDecimal(avgNetMargin, 1)}%)`;
  }
}

function getAverageBusinessMargin() {
  // Calculated as simple average of Amazon, Q-commerce, and Retail Net Margins
  const activeSku = state.skus[state.activeSkuIndex];
  const landed = getLandedCostForSku(activeSku);
  
  // Amazon Net Margin
  const amRes = getAmazonMetrics(landed);
  
  // Quick commerce Net Margin (average across 4 channels)
  let qcSum = 0;
  for (let i = 0; i < 4; i++) {
    const qcRes = getQCommerceMetricsForChannel(i, landed);
    qcSum += qcRes.netMarginPct;
  }
  const qcAvg = qcSum / 4;
  
  // Retail Net Margin
  const rtRes = getRetailMetrics(landed);
  
  return (amRes.netMarginPct + qcAvg + rtRes.netMarginPct) / 3;
}

// --- SHEET 2: SUPPLIER COMPARISON ENGINE ---
function calculateSuppliers() {
  const minCost = Math.min(...state.suppliers.map(s => s.costPerKg));
  const minLeadTime = Math.min(...state.suppliers.map(s => s.leadTime));
  const maxCapacity = Math.max(...state.suppliers.map(s => s.capacity));
  
  state.suppliers.forEach(sup => {
    // FSSAI & GST Compliances (Max 50 points)
    const fssaiPoints = sup.fssai.toLowerCase() === 'yes' ? 25 : 0;
    const gstPoints = sup.gst.toLowerCase() === 'yes' ? 25 : 0;
    
    // Cost per KG (Max 20 points) - Lower is better
    const costPoints = (minCost / sup.costPerKg) * 20;
    
    // Lead time (Max 15 points) - Lower is better
    const leadPoints = (minLeadTime / sup.leadTime) * 15;
    
    // Capacity (Max 15 points) - Higher is better
    const capPoints = (sup.capacity / maxCapacity) * 15;
    
    sup.score = fssaiPoints + gstPoints + costPoints + leadPoints + capPoints;
  });
  
  // Sort and assign ranks
  const sorted = [...state.suppliers].sort((a, b) => b.score - a.score);
  state.suppliers.forEach(sup => {
    sup.rank = sorted.findIndex(s => s.name === sup.name) + 1;
  });
  
  renderSuppliersTable();
}

function renderSuppliersTable() {
  const tbody = document.getElementById('suppliers-body');
  tbody.innerHTML = '';
  
  state.suppliers.forEach((sup, idx) => {
    const tr = document.createElement('tr');
    if (idx === state.activeSupplierIndex) {
      tr.style.backgroundColor = 'var(--primary-light)';
    }
    
    tr.innerHTML = `
      <td>
        <input type="text" class="cell-input" value="${sup.name}" data-idx="${idx}" data-field="name">
      </td>
      <td>
        <input type="text" class="cell-input" value="${sup.location}" data-idx="${idx}" data-field="location">
      </td>
      <td>
        <input type="text" class="cell-input" value="${sup.contact}" data-idx="${idx}" data-field="contact">
      </td>
      <td class="cell-center">
        <select class="styled-select" style="padding: 2px 4px; font-size: 0.8rem;" data-idx="${idx}" data-field="compliance">
          <option value="Yes/Yes" ${sup.fssai === 'Yes' && sup.gst === 'Yes' ? 'selected' : ''}>FSSAI & GST</option>
          <option value="Yes/No" ${sup.fssai === 'Yes' && sup.gst === 'No' ? 'selected' : ''}>FSSAI Only</option>
          <option value="No/Yes" ${sup.fssai === 'No' && sup.gst === 'Yes' ? 'selected' : ''}>GST Only</option>
          <option value="No/No" ${sup.fssai === 'No' && sup.gst === 'No' ? 'selected' : ''}>None</option>
        </select>
      </td>
      <td class="cell-right">
        <input type="number" class="cell-input number cell-right" value="${sup.moq}" data-idx="${idx}" data-field="moq">
      </td>
      <td class="cell-right">
        <input type="number" class="cell-input number cell-right" value="${sup.costPerKg}" data-idx="${idx}" data-field="costPerKg">
      </td>
      <td class="cell-right">
        <input type="number" class="cell-input number cell-right" value="${sup.packagingCost}" data-idx="${idx}" data-field="packagingCost">
      </td>
      <td class="cell-right">
        <input type="number" class="cell-input number cell-right" value="${sup.freightCost}" data-idx="${idx}" data-field="freightCost">
      </td>
      <td class="cell-center">
        <input type="number" class="cell-input number cell-center" value="${sup.leadTime}" data-idx="${idx}" data-field="leadTime">
      </td>
      <td class="cell-right">
        <input type="number" class="cell-input number cell-right" value="${sup.capacity}" data-idx="${idx}" data-field="capacity">
      </td>
      <td class="cell-center">
        <input type="number" class="cell-input number cell-center" min="1" max="5" step="0.1" value="${sup.qualityRating}" data-idx="${idx}" data-field="qualityRating">
      </td>
      <td>
        <input type="text" class="cell-input" value="${sup.paymentTerms}" data-idx="${idx}" data-field="paymentTerms">
      </td>
      <td class="cell-formula cell-right">${formatDecimal(sup.score, 1)} / 100</td>
      <td class="cell-center">
        <span class="badge ${sup.rank === 1 ? 'badge-success' : 'badge-warning'}">Rank ${sup.rank}</span>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function initSupplierSheetEvents() {
  const tbody = document.getElementById('suppliers-body');
  
  tbody.addEventListener('change', (e) => {
    const idx = parseInt(e.target.getAttribute('data-idx'));
    const field = e.target.getAttribute('data-field');
    if (isNaN(idx) || !field) return;
    
    let val = e.target.value;
    
    if (field === 'compliance') {
      const parts = val.split('/');
      state.suppliers[idx].fssai = parts[0];
      state.suppliers[idx].gst = parts[1];
    } else if (['moq', 'costPerKg', 'packagingCost', 'freightCost', 'leadTime', 'capacity', 'qualityRating'].includes(field)) {
      state.suppliers[idx][field] = parseFloat(val) || 0;
    } else {
      state.suppliers[idx][field] = val;
    }
    
    calculateAll();
  });
  
  document.getElementById('btn-add-supplier').addEventListener('click', () => {
    state.suppliers.push({
      name: `New Bihar Supplier ${state.suppliers.length + 1}`,
      location: "Bihar, India",
      contact: "Contact Details",
      fssai: "Yes",
      gst: "Yes",
      moq: 500,
      costPerKg: 370,
      packagingCost: 7,
      freightCost: 15,
      leadTime: 12,
      capacity: 4000,
      qualityRating: 4.0,
      paymentTerms: "Net 30 Days",
      notes: "Newly identified supplier."
    });
    
    // Refresh Top Selector
    const supplierSelect = document.getElementById('global-supplier-select');
    supplierSelect.appendChild(new Option(`New Bihar Supplier ${state.suppliers.length} (Bihar, India)`, state.suppliers.length - 1));
    
    calculateAll();
  });
}

// --- SHEET 3: PRODUCT COSTING ENGINE ---
function getLandedCostForSku(sku) {
  const primarySupplier = state.suppliers[state.activeSupplierIndex];
  const makhanaCostPerPack = sku.isManualCost 
    ? (sku.makhanaCostPack || 0) 
    : ((primarySupplier.costPerKg * sku.weight) / 1000);
  
  // Landed Cost = Makhana raw cost per pack + pouch/packaging + labels + barcode + freight + warehousing + misc
  return makhanaCostPerPack + sku.packagingCost + sku.labelCost + sku.barcodeCost + sku.freightCost + sku.warehousingCost + sku.miscCost;
}

function calculateProductCosting() {
  const tbody = document.getElementById('costing-body');
  tbody.innerHTML = '';
  
  const primarySupplier = state.suppliers[state.activeSupplierIndex];
  
  state.skus.forEach((sku, idx) => {
    if (!sku.isManualCost) {
      sku.makhanaCostPack = (primarySupplier.costPerKg * sku.weight) / 1000;
    }
    const landedPack = getLandedCostForSku(sku);
    const landedKg = landedPack * (1000 / sku.weight);
    
    const tr = document.createElement('tr');
    if (idx === state.activeSkuIndex) {
      tr.style.backgroundColor = 'var(--accent-light)';
    }
    
    tr.innerHTML = `
      <td>
        <input type="text" class="cell-input" value="${sku.name}" data-idx="${idx}" data-field="name">
      </td>
      <td class="cell-right">
        <input type="number" class="cell-input number cell-right" value="${sku.weight}" data-idx="${idx}" data-field="weight">
      </td>
      <td class="cell-right">
        <input type="number" class="cell-input number cell-right" step="0.1" value="${sku.makhanaCostPack}" data-idx="${idx}" data-field="makhanaCostPack">
      </td>
      <td class="cell-right">
        <input type="number" class="cell-input number cell-right" step="0.1" value="${sku.packagingCost}" data-idx="${idx}" data-field="packagingCost">
      </td>
      <td class="cell-right">
        <input type="number" class="cell-input number cell-right" step="0.1" value="${sku.labelCost}" data-idx="${idx}" data-field="labelCost">
      </td>
      <td class="cell-right">
        <input type="number" class="cell-input number cell-right" step="0.1" value="${sku.barcodeCost}" data-idx="${idx}" data-field="barcodeCost">
      </td>
      <td class="cell-right">
        <input type="number" class="cell-input number cell-right" step="0.1" value="${sku.freightCost}" data-idx="${idx}" data-field="freightCost">
      </td>
      <td class="cell-right">
        <input type="number" class="cell-input number cell-right" step="0.1" value="${sku.warehousingCost}" data-idx="${idx}" data-field="warehousingCost">
      </td>
      <td class="cell-right">
        <input type="number" class="cell-input number cell-right" step="0.1" value="${sku.miscCost}" data-idx="${idx}" data-field="miscCost">
      </td>
      <td class="cell-formula-bold cell-right">${formatINR(landedPack)}</td>
      <td class="cell-formula cell-right">${formatINR(landedKg)}</td>
    `;
    tbody.appendChild(tr);
  });
}

function initSkuSheetEvents() {
  const tbody = document.getElementById('costing-body');
  
  tbody.addEventListener('change', (e) => {
    const idx = parseInt(e.target.getAttribute('data-idx'));
    const field = e.target.getAttribute('data-field');
    if (isNaN(idx) || !field) return;
    
    let val = e.target.value;
    
    if (['weight', 'makhanaCostPack', 'packagingCost', 'labelCost', 'barcodeCost', 'freightCost', 'warehousingCost', 'miscCost'].includes(field)) {
      state.skus[idx][field] = parseFloat(val) || 0;
      if (field === 'makhanaCostPack') {
        if (val === '' || parseFloat(val) === 0) {
          state.skus[idx].isManualCost = false;
        } else {
          state.skus[idx].isManualCost = true;
        }
      }
    } else {
      state.skus[idx][field] = val;
    }
    
    calculateAll();
  });
  
  document.getElementById('btn-add-sku').addEventListener('click', () => {
    state.skus.push({
      name: `Flavor ${state.skus.length + 1} Spice`,
      weight: 100,
      packagingCost: 8.0,
      labelCost: 2.0,
      barcodeCost: 0.5,
      freightCost: 3.5,
      warehousingCost: 1.5,
      miscCost: 1.0
    });
    
    // Add default mock inventory planning
    state.inventory.push({ forecast: 1000, safetyStockDays: 10, actualStock: 500 });
    
    // Refresh selector
    const skuSelect = document.getElementById('global-sku-select');
    skuSelect.appendChild(new Option(`Flavor ${state.skus.length} Spice (100g)`, state.skus.length - 1));
    
    calculateAll();
  });
}

// --- SHEET 4: AMAZON PROFITABILITY ENGINE ---
function getAmazonMetrics(landedCost) {
  const am = state.amazon;
  
  // Commission Referral
  const referralFee = am.sellingPrice * (am.referralFeePct / 100);
  
  // Return penalty per unit: Estimated return rate * (Landed + Ship + 20% selling price losses)
  const returnCostPerUnit = (am.returnPct / 100) * (landedCost + am.shippingCost + 0.20 * am.sellingPrice);
  
  // Variable Costs
  const totalVariableNoAds = landedCost + referralFee + am.fulfillmentFee + am.shippingCost + am.packagingCost + returnCostPerUnit;
  
  // Gross Profit (Selling Price - Landed Cost)
  const grossProfit = am.sellingPrice - landedCost;
  
  // Net Profit before Ads
  const netProfitBeforeAds = am.sellingPrice - totalVariableNoAds;
  
  // Allocation of Ad spend per unit
  const adSpendPerUnit = am.advertisingSpend / am.unitsSold;
  
  // Net Profit
  const netProfit = netProfitBeforeAds - adSpendPerUnit;
  const netMarginPct = am.sellingPrice > 0 ? (netProfit / am.sellingPrice) * 100 : 0;
  
  // ROAS Calculation: SP / Contribution Margin before Ads
  const breakevenRoas = netProfitBeforeAds > 0 ? am.sellingPrice / netProfitBeforeAds : 999.0;
  
  return {
    referralFee,
    returnCostPerUnit,
    grossProfit,
    netProfit,
    netMarginPct,
    breakevenRoas,
    maxAdSpendAllowed: netProfitBeforeAds
  };
}

function calculateAmazon() {
  const activeSku = state.skus[state.activeSkuIndex];
  const landed = getLandedCostForSku(activeSku);
  
  // Update inputs indicator
  document.getElementById('am-landed-cost').textContent = formatINR(landed);
  
  const metrics = getAmazonMetrics(landed);
  
  document.getElementById('am-out-gross-profit').textContent = formatINR(metrics.grossProfit);
  
  const netProfitEl = document.getElementById('am-out-net-profit');
  netProfitEl.textContent = formatINR(metrics.netProfit);
  netProfitEl.style.color = metrics.netProfit >= 0 ? 'var(--success)' : 'var(--danger)';
  
  const marginEl = document.getElementById('am-out-margin');
  marginEl.textContent = `${formatDecimal(metrics.netMarginPct, 1)}%`;
  marginEl.className = `cell-formula cell-right ${metrics.netMarginPct > 20 ? 'text-success' : metrics.netMarginPct < 10 ? 'text-danger' : ''}`;
  
  document.getElementById('am-out-order-profit').textContent = formatINR(metrics.netProfit);
  document.getElementById('am-out-roas').textContent = `${formatDecimal(metrics.breakevenRoas, 2)}x`;
  document.getElementById('am-out-max-ad').textContent = formatINR(metrics.maxAdSpendAllowed);
}

function initAmazonSheetEvents() {
  const bindInput = (id, stateKey) => {
    const el = document.getElementById(id);
    el.addEventListener('input', (e) => {
      state.amazon[stateKey] = parseFloat(e.target.value) || 0;
      calculateAll();
    });
  };
  
  bindInput('am-input-mrp', 'mrp');
  bindInput('am-input-sp', 'sellingPrice');
  bindInput('am-input-referral', 'referralFeePct');
  bindInput('am-input-fba', 'fulfillmentFee');
  bindInput('am-input-shipping', 'shippingCost');
  bindInput('am-input-return', 'returnPct');
  bindInput('am-input-ads', 'advertisingSpend');
  bindInput('am-input-units', 'unitsSold');
  bindInput('am-input-pkg', 'packagingCost');
}

// --- SHEET 5: QUICK COMMERCE ECONOMICS ENGINE ---
function getQCommerceMetricsForChannel(idx, landedCost) {
  const qc = state.qcommerce;
  const mrp = qc.mrp[idx];
  const marginPct = qc.tradeMarginPct[idx];
  const listFee = qc.listingFees[idx];
  const mktPct = qc.marketingFeesPct[idx];
  const logistics = qc.logisticsCost[idx];
  const warehousing = qc.warehousingCost[idx];
  const discountPct = qc.promoDiscountPct[idx];
  
  const discPrice = mrp * (1 - discountPct / 100);
  const tradeMarginAmt = discPrice * (marginPct / 100);
  const marketingFeeAmt = discPrice * (mktPct / 100);
  
  const netRealization = discPrice - tradeMarginAmt - marketingFeeAmt - listFee;
  const netProfit = netRealization - landedCost - logistics - warehousing;
  const netMarginPct = netRealization > 0 ? (netProfit / netRealization) * 100 : 0;
  
  return {
    discPrice,
    tradeMarginAmt,
    marketingFeeAmt,
    netRealization,
    netProfit,
    netMarginPct
  };
}

function calculateQCommerce() {
  const tbody = document.getElementById('qcommerce-body');
  tbody.innerHTML = '';
  
  const activeSku = state.skus[state.activeSkuIndex];
  const landed = getLandedCostForSku(activeSku);
  const qc = state.qcommerce;
  
  const rows = [
    { label: 'Maximum Retail Price (MRP)', field: 'mrp', isInput: true },
    { label: 'Trade Margin (%)', field: 'tradeMarginPct', isInput: true },
    { label: 'Listing Fees / Pack (₹)', field: 'listingFees', isInput: true },
    { label: 'Marketing Fees (%)', field: 'marketingFeesPct', isInput: true },
    { label: 'Logistics Cost / Pack (₹)', field: 'logisticsCost', isInput: true },
    { label: 'Warehousing Cost / Pack (₹)', field: 'warehousingCost', isInput: true },
    { label: 'Promotional Discount (%)', field: 'promoDiscountPct', isInput: true },
    { label: 'SKU Landed Cost / Pack (Formula)', field: 'landed', isInput: false },
    { label: 'Net Realization (Selling Price)', field: 'realization', isInput: false },
    { label: 'Net Profit per Pack (Formula)', field: 'netProfit', isInput: false },
    { label: 'Net Margin (%)', field: 'margin', isInput: false }
  ];
  
  rows.forEach((row, rowIdx) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td style="font-weight: ${row.isInput ? '500' : '600'};">${row.label}</td>`;
    
    for (let cIdx = 0; cIdx < 4; cIdx++) {
      const channelMetrics = getQCommerceMetricsForChannel(cIdx, landed);
      const td = document.createElement('td');
      td.className = 'cell-right';
      
      if (row.isInput) {
        const val = qc[row.field][cIdx];
        td.innerHTML = `<input type="number" class="cell-input number cell-right" step="0.1" value="${val}" data-channel="${cIdx}" data-field="${row.field}">`;
      } else {
        td.className += ' cell-formula';
        if (row.field === 'landed') {
          td.textContent = formatINR(landed);
        } else if (row.field === 'realization') {
          td.textContent = formatINR(channelMetrics.netRealization);
        } else if (row.field === 'netProfit') {
          td.textContent = formatINR(channelMetrics.netProfit);
          td.style.color = channelMetrics.netProfit >= 0 ? 'var(--success)' : 'var(--danger)';
        } else if (row.field === 'margin') {
          const margin = channelMetrics.netMarginPct;
          td.textContent = `${formatDecimal(margin, 1)}%`;
          
          if (margin > 20) {
            td.className += ' margin-high';
          } else if (margin >= 10) {
            td.className += ' margin-med';
          } else {
            td.className += ' margin-low';
          }
        }
      }
      tr.appendChild(td);
    }
    tbody.appendChild(tr);
  });
}

function initQCommerceEvents() {
  const tbody = document.getElementById('qcommerce-body');
  
  tbody.addEventListener('change', (e) => {
    const cIdx = parseInt(e.target.getAttribute('data-channel'));
    const field = e.target.getAttribute('data-field');
    if (isNaN(cIdx) || !field) return;
    
    state.qcommerce[field][cIdx] = parseFloat(e.target.value) || 0;
    calculateAll();
  });
}

// --- SHEET 6: RETAIL DISTRIBUTION MODEL ENGINE ---
function getRetailMetrics(landedCost) {
  const rt = state.retail;
  
  // PTS (Price to Stockist / Distributor)
  // PTS = MRP * (1 - Retailer Margin) * (1 - Distributor Margin)
  const pts = rt.mrp * (1 - rt.retailerMarginPct / 100) * (1 - rt.distributorMarginPct / 100);
  
  // Scheme discount amount
  const ptsAfterScheme = pts * (1 - rt.schemePct / 100);
  
  // Realization
  const companyRealization = ptsAfterScheme;
  
  // Variable Costs
  const totalCost = landedCost + rt.salesTeamCost + rt.transportationCost;
  
  const netProfit = companyRealization - totalCost;
  const netMarginPct = companyRealization > 0 ? (netProfit / companyRealization) * 100 : 0;
  
  return {
    pts,
    companyRealization,
    netProfit,
    netMarginPct
  };
}

function calculateRetail() {
  const activeSku = state.skus[state.activeSkuIndex];
  const landed = getLandedCostForSku(activeSku);
  
  document.getElementById('rt-landed-cost').textContent = formatINR(landed);
  
  const metrics = getRetailMetrics(landed);
  
  document.getElementById('rt-out-pts').textContent = formatINR(metrics.pts);
  document.getElementById('rt-out-realization').textContent = formatINR(metrics.companyRealization);
  
  const profitEl = document.getElementById('rt-out-net-profit');
  profitEl.textContent = formatINR(metrics.netProfit);
  profitEl.style.color = metrics.netProfit >= 0 ? 'var(--success)' : 'var(--danger)';
  
  const marginEl = document.getElementById('rt-out-margin');
  marginEl.textContent = `${formatDecimal(metrics.netMarginPct, 1)}%`;
  marginEl.className = `cell-formula cell-right ${metrics.netMarginPct > 20 ? 'text-success' : metrics.netMarginPct < 10 ? 'text-danger' : ''}`;
}

function initRetailEvents() {
  const bindInput = (id, stateKey) => {
    const el = document.getElementById(id);
    el.addEventListener('input', (e) => {
      state.retail[stateKey] = parseFloat(e.target.value) || 0;
      calculateAll();
    });
  };
  
  bindInput('rt-input-mrp', 'mrp');
  bindInput('rt-input-dist-margin', 'distributorMarginPct');
  bindInput('rt-input-ret-margin', 'retailerMarginPct');
  bindInput('rt-input-scheme', 'schemePct');
  bindInput('rt-input-sales-cost', 'salesTeamCost');
  bindInput('rt-input-freight', 'transportationCost');
  bindInput('rt-input-volume', 'volume');
}

// --- SHEET 7: INVENTORY PLANNER ENGINE ---
function calculateInventory() {
  const tbody = document.getElementById('inventory-body');
  tbody.innerHTML = '';
  
  const primarySupplier = state.suppliers[state.activeSupplierIndex];
  
  state.skus.forEach((sku, idx) => {
    const inv = state.inventory[idx];
    const landed = getLandedCostForSku(sku);
    
    // Daily sales rate
    const dailyRate = inv.forecast / 30;
    
    // Safety stock
    const safetyStock = dailyRate * inv.safetyStockDays;
    
    // Reorder Point = Daily Rate * Lead Time + Safety Stock
    const reorderPoint = (dailyRate * primarySupplier.leadTime) + safetyStock;
    
    // Order Requirement (assume warehouse needs at least a 30-day stock buffer)
    const requiredOrder = Math.max(0, Math.ceil(inv.forecast - inv.actualStock));
    
    // Stock asset value
    const stockVal = inv.actualStock * landed;
    
    const isLowStock = inv.actualStock < reorderPoint;
    
    const tr = document.createElement('tr');
    if (idx === state.activeSkuIndex) {
      tr.style.backgroundColor = 'var(--accent-light)';
    }
    
    tr.innerHTML = `
      <td style="font-weight: 500;">${sku.name}</td>
      <td class="cell-right">
        <input type="number" class="cell-input number cell-right" value="${inv.forecast}" data-idx="${idx}" data-field="forecast">
      </td>
      <td class="cell-formula cell-right">${formatDecimal(dailyRate, 1)} / day</td>
      <td class="cell-right">
        <input type="number" class="cell-input number cell-right" value="${inv.safetyStockDays}" data-idx="${idx}" data-field="safetyStockDays">
      </td>
      <td class="cell-formula cell-center">${primarySupplier.leadTime} days</td>
      <td class="cell-right">
        <input type="number" class="cell-input number cell-right" value="${inv.actualStock}" data-idx="${idx}" data-field="actualStock">
      </td>
      <td class="cell-formula cell-right">${formatDecimal(safetyStock, 0)} packs</td>
      <td class="cell-formula cell-right">${formatDecimal(reorderPoint, 0)} packs</td>
      <td class="cell-formula-bold cell-right" style="color: ${requiredOrder > 0 ? 'var(--accent)' : 'inherit'};">${formatDecimal(requiredOrder, 0)} packs</td>
      <td class="cell-formula cell-right">${formatINR(stockVal)}</td>
      <td class="cell-center">
        <span class="badge ${isLowStock ? 'badge-danger' : 'badge-success'}">
          ${isLowStock ? '🚨 REORDER NOW' : '✅ HEALTHY'}
        </span>
      </td>
    `;
    tbody.appendChild(tr);
  });
}

function initInventoryEvents() {
  const tbody = document.getElementById('inventory-body');
  
  tbody.addEventListener('change', (e) => {
    const idx = parseInt(e.target.getAttribute('data-idx'));
    const field = e.target.getAttribute('data-field');
    if (isNaN(idx) || !field) return;
    
    state.inventory[idx][field] = parseFloat(e.target.value) || 0;
    calculateAll();
  });
}

// --- SHEET 8: WORKING CAPITAL ENGINE ---
function calculateWorkingCapital() {
  const wc = state.workingCapital;
  
  // 1. Calculate Inventory stock asset value
  let totalStockVal = 0;
  state.skus.forEach((sku, idx) => {
    const landed = getLandedCostForSku(sku);
    totalStockVal += state.inventory[idx].actualStock * landed;
  });
  
  document.getElementById('wc-inventory-value').textContent = formatINR(totalStockVal);
  
  // 2. Average Landed Cost ratio
  let totalLanded = 0;
  state.skus.forEach(sku => totalLanded += getLandedCostForSku(sku));
  const avgLanded = totalLanded / state.skus.length;
  
  // 3. Raw Materials Procurement: (Sales / Retail Selling Price) * Supplier Cost
  // Using MRP as retail base
  const mrp = state.retail.mrp;
  const rawMaterialRatio = avgLanded / mrp;
  const monthlyProcurement = wc.monthlySalesOverride * rawMaterialRatio;
  
  document.getElementById('wc-procurement-value').textContent = formatINR(monthlyProcurement);
  
  // Receivables = Monthly Sales * Customer Credit Days / 30
  const receivables = wc.monthlySalesOverride * (wc.customerCreditDays / 30);
  
  // Payables = Monthly Procurement * Supplier Credit Days / 30
  const payables = monthlyProcurement * (wc.supplierCreditDays / 30);
  
  // Cash Buffer (1 month of fixed operational overheads)
  const fixedOverheads = getMonthlyFixedCosts();
  
  // Net Working Capital = Receivables + Inventory Asset Value + Cash Buffer - Payables
  const netWorkingCapital = receivables + totalStockVal + fixedOverheads - payables;
  
  document.getElementById('wc-out-receivables').textContent = formatINR(receivables);
  document.getElementById('wc-out-payables').textContent = formatINR(payables);
  document.getElementById('wc-out-buffer').textContent = formatINR(fixedOverheads);
  
  const wcNeedEl = document.getElementById('wc-out-total-need');
  wcNeedEl.textContent = formatINR(netWorkingCapital);
  wcNeedEl.style.color = netWorkingCapital >= 0 ? 'var(--danger)' : 'var(--success)';
}

function initCapitalEvents() {
  const bindInput = (id, stateKey) => {
    const el = document.getElementById(id);
    el.addEventListener('input', (e) => {
      state.workingCapital[stateKey] = parseFloat(e.target.value) || 0;
      calculateAll();
    });
  };
  
  bindInput('wc-input-sales', 'monthlySalesOverride');
  bindInput('wc-input-receivable-days', 'customerCreditDays');
  bindInput('wc-input-payable-days', 'supplierCreditDays');
}

function getMonthlyFixedCosts() {
  const be = state.breakeven;
  return be.salaries + be.rent + be.compliance + be.marketing + be.software + be.misc;
}

// --- SHEET 9: BREAK-EVEN ANALYSIS ENGINE ---
function calculateBreakEven() {
  const fixed = getMonthlyFixedCosts();
  
  // Get Average Margin & Landed
  let landedSum = 0;
  state.skus.forEach(s => landedSum += getLandedCostForSku(s));
  const avgLanded = landedSum / state.skus.length;
  
  const avgMargin = getAverageBusinessMargin();
  const avgSp = state.amazon.sellingPrice; // Use amazon selling price as avg proxy
  
  // Contribution per pack = Average ASP * Average Margin %
  const contributionPerPack = avgSp * (avgMargin / 100);
  
  // Break-even Units = Fixed Cost / Contribution per Pack
  const breakEvenUnits = contributionPerPack > 0 ? fixed / contributionPerPack : 999999;
  
  // Break-even Revenue = Break even units * ASP
  const breakEvenRevenue = breakEvenUnits * avgSp;
  
  document.getElementById('be-avg-margin').textContent = `${formatDecimal(avgMargin, 1)}%`;
  document.getElementById('be-landed-val').textContent = formatINR(avgLanded);
  
  document.getElementById('be-out-fixed').textContent = formatINR(fixed);
  document.getElementById('be-out-contrib').textContent = formatINR(contributionPerPack);
  document.getElementById('be-out-units').textContent = `${formatDecimal(breakEvenUnits, 0)} packs`;
  document.getElementById('be-out-revenue').textContent = formatINR(breakEvenRevenue);
}

function initBreakEvenEvents() {
  const bindInput = (id, stateKey) => {
    const el = document.getElementById(id);
    el.addEventListener('input', (e) => {
      state.breakeven[stateKey] = parseFloat(e.target.value) || 0;
      calculateAll();
    });
  };
  
  bindInput('be-input-salaries', 'salaries');
  bindInput('be-input-rent', 'rent');
  bindInput('be-input-compliance', 'compliance');
  bindInput('be-input-marketing', 'marketing');
  bindInput('be-input-software', 'software');
  bindInput('be-input-misc', 'misc');
}

// --- SHEET 10: 3-YEAR FINANCIAL PROJECTIONS ---
function calculateProjections() {
  const pr = state.projections;
  
  const y1Growth = pr.growthY1 / 100;
  const y2Growth = pr.growthY2 / 100;
  const y3Growth = pr.growthY3 / 100;
  
  let currentRev = pr.startRevenue;
  
  const monthlyData = [];
  
  // Year 1 Projections
  let y1RevenueSum = 0;
  for (let m = 1; m <= 12; m++) {
    if (m > 1) {
      currentRev = currentRev * (1 + y1Growth);
    }
    const gp = currentRev * (pr.grossMarginPct / 100);
    const np = currentRev * (pr.netMarginPct / 100);
    
    // Inventory needs (assume 1.5x sales value in warehouse)
    let landedAvg = 0;
    state.skus.forEach(s => landedAvg += getLandedCostForSku(s));
    landedAvg = landedAvg / state.skus.length;
    
    const qtyNeed = (currentRev / state.goalTracker.asp) * 1.5;
    
    monthlyData.push({
      month: `Month ${m}`,
      revenue: currentRev,
      gp,
      np,
      inventoryQty: qtyNeed,
      cashFlow: np
    });
    
    y1RevenueSum += currentRev;
  }
  
  // Year 2 Projections
  let y2RevenueSum = 0;
  for (let m = 13; m <= 24; m++) {
    currentRev = currentRev * (1 + y2Growth);
    y2RevenueSum += currentRev;
  }
  
  // Year 3 Projections
  let y3RevenueSum = 0;
  for (let m = 25; m <= 36; m++) {
    currentRev = currentRev * (1 + y3Growth);
    y3RevenueSum += currentRev;
  }
  
  // Render Summary Table
  const summaryBody = document.getElementById('projections-summary-body');
  summaryBody.innerHTML = `
    <tr>
      <td style="font-weight: 600;">Year 1 Projections</td>
      <td class="cell-formula cell-right">${formatINR(y1RevenueSum)}</td>
      <td class="cell-formula cell-right">${formatINR(y1RevenueSum * (pr.grossMarginPct / 100))}</td>
      <td class="cell-formula cell-right" style="color: var(--success);">${formatINR(y1RevenueSum * (pr.netMarginPct / 100))}</td>
      <td class="cell-formula cell-right">${formatINR(y1RevenueSum / 12)}</td>
    </tr>
    <tr>
      <td style="font-weight: 600;">Year 2 Projections</td>
      <td class="cell-formula cell-right">${formatINR(y2RevenueSum)}</td>
      <td class="cell-formula cell-right">${formatINR(y2RevenueSum * (pr.grossMarginPct / 100))}</td>
      <td class="cell-formula cell-right" style="color: var(--success);">${formatINR(y2RevenueSum * (pr.netMarginPct / 100))}</td>
      <td class="cell-formula cell-right">${formatINR(y2RevenueSum / 12)}</td>
    </tr>
    <tr>
      <td style="font-weight: 600;">Year 3 Projections</td>
      <td class="cell-formula cell-right">${formatINR(y3RevenueSum)}</td>
      <td class="cell-formula cell-right">${formatINR(y3RevenueSum * (pr.grossMarginPct / 100))}</td>
      <td class="cell-formula cell-right" style="color: var(--success);">${formatINR(y3RevenueSum * (pr.netMarginPct / 100))}</td>
      <td class="cell-formula cell-right">${formatINR(y3RevenueSum / 12)}</td>
    </tr>
  `;
  
  // Render Monthly Grid (First 12 Months)
  const monthlyBody = document.getElementById('projections-monthly-body');
  monthlyBody.innerHTML = '';
  
  monthlyData.forEach(d => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td style="font-weight: 500;">${d.month}</td>
      <td class="cell-formula cell-right">${formatINR(d.revenue)}</td>
      <td class="cell-formula cell-right">${formatINR(d.gp)}</td>
      <td class="cell-formula cell-right" style="color: var(--success);">${formatINR(d.np)}</td>
      <td class="cell-formula cell-right">${formatDecimal(d.inventoryQty, 0)} packs</td>
      <td class="cell-formula cell-right">${formatINR(d.cashFlow)}</td>
    `;
    monthlyBody.appendChild(tr);
  });
  
  // Save year summaries for goal calculations & charts
  state.yearlyRevenue = [y1RevenueSum, y2RevenueSum, y3RevenueSum];
  state.yearlyProfit = [
    y1RevenueSum * (pr.netMarginPct / 100),
    y2RevenueSum * (pr.netMarginPct / 100),
    y3RevenueSum * (pr.netMarginPct / 100)
  ];
  state.monthlyRevenueTrend = monthlyData.map(d => d.revenue);
  state.monthlyProfitTrend = monthlyData.map(d => d.np);
}

function initProjectionsEvents() {
  const bindInput = (id, stateKey) => {
    const el = document.getElementById(id);
    el.addEventListener('input', (e) => {
      state.projections[stateKey] = parseFloat(e.target.value) || 0;
      calculateAll();
    });
  };
  
  bindInput('pr-input-start-rev', 'startRevenue');
  bindInput('pr-input-growth-y1', 'growthY1');
  bindInput('pr-input-growth-y2', 'growthY2');
  bindInput('pr-input-growth-y3', 'growthY3');
  bindInput('pr-input-gross-margin', 'grossMarginPct');
  bindInput('pr-input-net-margin', 'netMarginPct');
}

// --- SHEET 11: ₹2 CRORE PROFIT TARGET TRACKER ---
function calculateGoalTracker() {
  const tr = state.goalTracker;
  const target = 20000000; // 2 Crore
  
  const profitPerPack = tr.asp * (tr.netMarginPct / 100);
  const packsRequired = profitPerPack > 0 ? target / profitPerPack : 999999;
  
  const monthlyPacks = packsRequired / 36; // Assuming 3-year execution timeline
  const monthlyRevenue = monthlyPacks * tr.asp;
  const annualRevenue = monthlyRevenue * 12;
  
  document.getElementById('tr-out-profit-pack').textContent = formatINR(profitPerPack);
  document.getElementById('tr-out-total-packs').textContent = `${formatDecimal(packsRequired, 0)} packs`;
  document.getElementById('tr-out-total-revenue').textContent = formatINR(packsRequired * tr.asp);
  document.getElementById('tr-out-monthly-packs').textContent = `${formatDecimal(monthlyPacks, 0)} packs/mo`;
  document.getElementById('tr-out-monthly-revenue').textContent = `${formatINR(monthlyRevenue)}/mo`;
  document.getElementById('tr-out-annual-revenue').textContent = `${formatINR(annualRevenue)}/yr`;
  
  // Calculate Progress Percent: cumulative 3-year profit vs 2 Crore target
  const threeYearAccumProfit = state.yearlyProfit ? state.yearlyProfit.reduce((a, b) => a + b, 0) : 0;
  const progressPct = Math.min(100, (threeYearAccumProfit / target) * 100);
  
  document.getElementById('goal-out-percent').textContent = `${formatDecimal(progressPct, 1)}%`;
  
  const summaryEl = document.getElementById('goal-out-summary-text');
  if (progressPct >= 100) {
    summaryEl.className = 'insight-text text-success';
    summaryEl.textContent = `Target Achieved! 3-Year Projected Profit is ${formatINR(threeYearAccumProfit)}.`;
  } else {
    summaryEl.className = 'insight-text';
    summaryEl.textContent = `3-Year projected profit of ${formatINR(threeYearAccumProfit)} satisfies ${formatDecimal(progressPct, 1)}% of our ₹2 Crore milestone.`;
  }
  
  // Update progress ring SVG
  const circle = document.getElementById('goal-progress-ring');
  const radius = circle.r.baseVal.value;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (progressPct / 100) * circumference;
  circle.style.strokeDashoffset = offset;
}

function initTrackerEvents() {
  const bindInput = (id, stateKey) => {
    const el = document.getElementById(id);
    el.addEventListener('input', (e) => {
      state.goalTracker[stateKey] = parseFloat(e.target.value) || 0;
      calculateAll();
    });
  };
  
  bindInput('tr-input-asp', 'asp');
  bindInput('tr-input-margin', 'netMarginPct');
}

// --- SHEET 12: DECISION DASHBOARD ENGINE ---
function calculateDecisionDashboard() {
  const activeSku = state.skus[state.activeSkuIndex];
  const landed = getLandedCostForSku(activeSku);
  const avgMargin = getAverageBusinessMargin();
  
  // Q1: Profitable?
  const profitBadge = document.getElementById('dec-q1-flag');
  const profitVal = document.getElementById('dec-q1-val');
  const profitAns = document.getElementById('dec-q1-ans');
  const monthlyProfitAvg = state.monthlyProfitTrend ? state.monthlyProfitTrend[0] : 0;
  
  profitVal.textContent = `${formatINR(monthlyProfitAvg)}/mo (NP)`;
  if (avgMargin > 15) {
    profitBadge.innerHTML = '<span class="badge badge-success">Highly Profitable</span>';
    profitAns.textContent = "Yes, margins exceed optimal targets. Product-market fit is highly viable.";
    document.getElementById('dec-status-text').textContent = "Excellent margin structure. Brand matches premium standards with stable raw material costs.";
    document.getElementById('dec-status-metric').textContent = `Profit Margin: ${formatDecimal(avgMargin, 1)}%`;
  } else if (avgMargin >= 10) {
    profitBadge.innerHTML = '<span class="badge badge-warning">Moderate</span>';
    profitAns.textContent = "Yes, but cost control measures needed. Retaining schemes should be audited.";
    document.getElementById('dec-status-text').textContent = "Moderate viability. Freight optimization or localized processing in Bihar required.";
    document.getElementById('dec-status-metric').textContent = `Profit Margin: ${formatDecimal(avgMargin, 1)}%`;
  } else {
    profitBadge.innerHTML = '<span class="badge badge-danger">High Risk</span>';
    profitAns.textContent = "No, margins are currently below sustainable business index limits.";
    document.getElementById('dec-status-text').textContent = "Attention! Landed manufacturing costs are too high relative to sales realizations.";
    document.getElementById('dec-status-metric').textContent = `Profit Margin: ${formatDecimal(avgMargin, 1)}%`;
  }
  
  // Q2: Best Channel?
  const channels = ['Amazon', 'Zepto', 'Blinkit', 'Instamart', 'BigBasket', 'Retail Distribution'];
  
  // Gather Net Margin arrays
  const amRes = getAmazonMetrics(landed);
  const rtRes = getRetailMetrics(landed);
  
  const channelMargins = [
    amRes.netMarginPct,
    getQCommerceMetricsForChannel(0, landed).netMarginPct,
    getQCommerceMetricsForChannel(1, landed).netMarginPct,
    getQCommerceMetricsForChannel(2, landed).netMarginPct,
    getQCommerceMetricsForChannel(3, landed).netMarginPct,
    rtRes.netMarginPct
  ];
  
  let bestIdx = 0;
  let maxMargin = -999;
  channelMargins.forEach((m, idx) => {
    if (m > maxMargin) {
      maxMargin = m;
      bestIdx = idx;
    }
  });
  
  document.getElementById('dec-q2-ans').textContent = `Focus marketing capital allocations on ${channels[bestIdx]}.`;
  document.getElementById('dec-q2-val').textContent = `${formatDecimal(maxMargin, 1)}% Margin`;
  document.getElementById('dec-q2-flag').innerHTML = `<span class="badge badge-success">${channels[bestIdx]}</span>`;
  
  document.getElementById('dec-channel-text').textContent = `${channels[bestIdx]} yields the maximum contribution to brand profitability before marketing adjustments.`;
  document.getElementById('dec-channel-metric').textContent = `Best: ${channels[bestIdx]}`;
  
  // Save for charts
  state.decisionChannelMargins = channelMargins;
  state.decisionChannels = channels;
  
  // Q3: Best Supplier
  let bestSupplier = state.suppliers[0];
  state.suppliers.forEach(s => {
    if (s.score > bestSupplier.score) {
      bestSupplier = s;
    }
  });
  
  document.getElementById('dec-q3-ans').textContent = `${bestSupplier.name} (Rank 1 compliance and pricing).`;
  document.getElementById('dec-q3-val').textContent = `Score: ${formatDecimal(bestSupplier.score, 1)}/100`;
  document.getElementById('dec-q3-flag').innerHTML = `<span class="badge badge-success">Rank 1</span>`;
  
  document.getElementById('dec-supplier-text').textContent = `Primary contract recommended with ${bestSupplier.name} due to lead times (${bestSupplier.leadTime} days) & capacity.`;
  document.getElementById('dec-supplier-metric').textContent = bestSupplier.name;
  
  // Q4: Inventory requirements
  let totalOrderNeeded = 0;
  state.skus.forEach((sku, idx) => {
    const inv = state.inventory[idx];
    const dailyRate = inv.forecast / 30;
    const reorderPoint = (dailyRate * state.suppliers[state.activeSupplierIndex].leadTime) + (dailyRate * inv.safetyStockDays);
    totalOrderNeeded += Math.max(0, Math.ceil(inv.forecast - inv.actualStock));
  });
  
  document.getElementById('dec-q4-ans').textContent = "Packs required to replenish warehouse safety limits.";
  document.getElementById('dec-q4-val').textContent = `${formatDecimal(totalOrderNeeded, 0)} packs`;
  document.getElementById('dec-q4-flag').innerHTML = totalOrderNeeded > 0 ? '<span class="badge badge-warning">Replenish</span>' : '<span class="badge badge-success">Optimized</span>';
  
  // Q5: Working capital needed
  let totalStockVal = 0;
  state.skus.forEach((sku, idx) => {
    totalStockVal += state.inventory[idx].actualStock * getLandedCostForSku(sku);
  });
  const wc = state.workingCapital;
  const receivables = wc.monthlySalesOverride * (wc.customerCreditDays / 30);
  let landedSum = 0;
  state.skus.forEach(s => landedSum += getLandedCostForSku(s));
  const avgLanded = landedSum / state.skus.length;
  const rawMaterialRatio = avgLanded / state.retail.mrp;
  const monthlyProcurement = wc.monthlySalesOverride * rawMaterialRatio;
  const payables = monthlyProcurement * (wc.supplierCreditDays / 30);
  const fixedOverheads = getMonthlyFixedCosts();
  const netWorkingCapital = receivables + totalStockVal + fixedOverheads - payables;
  
  document.getElementById('dec-q5-ans').textContent = "Total cash flow buffer needed for AR & stock holding.";
  document.getElementById('dec-q5-val').textContent = formatINR(netWorkingCapital);
  document.getElementById('dec-q5-flag').innerHTML = `<span class="badge ${netWorkingCapital > 1000000 ? 'badge-danger' : 'badge-warning'}">Funding Need</span>`;
  
  // Save for decision charts
  state.decisionInventoryVal = totalStockVal;
  state.decisionWcNeed = netWorkingCapital;
  
  // Q6: Target goal
  const goalTr = state.goalTracker;
  const profitPerPack = goalTr.asp * (goalTr.netMarginPct / 100);
  const packsRequired = profitPerPack > 0 ? 20000000 / profitPerPack : 0;
  const monthlyPacks = packsRequired / 36;
  const annualRevTarget = (monthlyPacks * goalTr.asp) * 12;
  
  document.getElementById('dec-q6-ans').textContent = "Yearly sales run rate targets (36-month road map).";
  document.getElementById('dec-q6-val').textContent = `${formatINR(annualRevTarget)}/yr`;
}

// --- SHEET 1: OVERVIEW CARD UPDATES ---
function renderOverviewKpis() {
  const activeSku = state.skus[state.activeSkuIndex];
  const landed = getLandedCostForSku(activeSku);
  
  // Get annual projected revenue and net profit
  const annualRev = state.yearlyRevenue ? state.yearlyRevenue[0] : 0;
  const annualNetProfit = state.yearlyProfit ? state.yearlyProfit[0] : 0;
  const grossMargin = state.projections.grossMarginPct;
  const netMargin = state.projections.netMarginPct;
  
  document.getElementById('ov-revenue').textContent = formatINR(annualRev);
  document.getElementById('ov-gross-profit').textContent = formatINR(annualRev * (grossMargin / 100));
  document.getElementById('ov-gross-margin').textContent = `${formatDecimal(grossMargin, 1)}% Margin`;
  document.getElementById('ov-net-profit').textContent = formatINR(annualNetProfit);
  document.getElementById('ov-net-margin').textContent = `${formatDecimal(netMargin, 1)}% Margin`;
  
  // Net Working Capital
  let totalStockVal = 0;
  state.skus.forEach((sku, idx) => {
    totalStockVal += state.inventory[idx].actualStock * getLandedCostForSku(sku);
  });
  const wc = state.workingCapital;
  const receivables = wc.monthlySalesOverride * (wc.customerCreditDays / 30);
  let landedSum = 0;
  state.skus.forEach(s => landedSum += getLandedCostForSku(s));
  const avgLanded = landedSum / state.skus.length;
  const rawMaterialRatio = avgLanded / state.retail.mrp;
  const monthlyProcurement = wc.monthlySalesOverride * rawMaterialRatio;
  const payables = monthlyProcurement * (wc.supplierCreditDays / 30);
  const fixedOverheads = getMonthlyFixedCosts();
  const netWorkingCapital = receivables + totalStockVal + fixedOverheads - payables;
  
  document.getElementById('ov-working-capital').textContent = formatINR(netWorkingCapital);
  
  // Extra KPIs
  document.getElementById('ov-monthly-sales').textContent = formatINR(annualRev / 12);
  document.getElementById('ov-inventory-val').textContent = formatINR(totalStockVal);
  
  // Break-even
  const fixed = getMonthlyFixedCosts();
  const avgSp = state.amazon.sellingPrice;
  const avgMargin = getAverageBusinessMargin();
  const contributionPerPack = avgSp * (avgMargin / 100);
  const breakEvenUnits = contributionPerPack > 0 ? fixed / contributionPerPack : 0;
  const breakEvenRevenue = breakEvenUnits * avgSp;
  document.getElementById('ov-break-even').textContent = formatINR(breakEvenRevenue);
  
  // Goal Progress
  const threeYearAccumProfit = state.yearlyProfit ? state.yearlyProfit.reduce((a, b) => a + b, 0) : 0;
  const progressPct = Math.min(100, (threeYearAccumProfit / 20000000) * 100);
  document.getElementById('ov-goal-pct').textContent = `${formatDecimal(progressPct, 1)}%`;
}

// --- VISUALIZATION DRAW ENGINE (CHART.JS) ---
function renderOverviewCharts() {
  const ctxTrend = document.getElementById('overviewTrendChart').getContext('2d');
  const ctxChannel = document.getElementById('overviewChannelChart').getContext('2d');
  const ctxSku = document.getElementById('overviewSKUChart').getContext('2d');
  
  // 1. Revenue & Profit Trend Chart
  if (charts.overviewTrend) {
    charts.overviewTrend.destroy();
  }
  
  charts.overviewTrend = new Chart(ctxTrend, {
    type: 'line',
    data: {
      labels: ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12'],
      datasets: [
        {
          label: 'Projected Revenue',
          data: state.monthlyRevenueTrend || [],
          borderColor: '#0284c7',
          backgroundColor: 'rgba(2, 132, 199, 0.05)',
          fill: true,
          tension: 0.3
        },
        {
          label: 'Projected Net Profit',
          data: state.monthlyProfitTrend || [],
          borderColor: '#10b981',
          backgroundColor: 'rgba(16, 185, 129, 0.05)',
          fill: true,
          tension: 0.3
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom' }
      },
      scales: {
        y: {
          ticks: {
            callback: function(value) { return '₹' + value/1000 + 'k'; }
          }
        }
      }
    }
  });
  
  // 2. Channel share (GP contribution proxy from margins)
  if (charts.overviewChannel) {
    charts.overviewChannel.destroy();
  }
  
  const activeSku = state.skus[state.activeSkuIndex];
  const landed = getLandedCostForSku(activeSku);
  const channels = ['Amazon', 'Zepto', 'Blinkit', 'Instamart', 'BigBasket', 'Retail'];
  
  const profits = [
    Math.max(0, getAmazonMetrics(landed).netProfit),
    Math.max(0, getQCommerceMetricsForChannel(0, landed).netProfit),
    Math.max(0, getQCommerceMetricsForChannel(1, landed).netProfit),
    Math.max(0, getQCommerceMetricsForChannel(2, landed).netProfit),
    Math.max(0, getQCommerceMetricsForChannel(3, landed).netProfit),
    Math.max(0, getRetailMetrics(landed).netProfit)
  ];
  
  charts.overviewChannel = new Chart(ctxChannel, {
    type: 'doughnut',
    data: {
      labels: channels,
      datasets: [{
        data: profits,
        backgroundColor: [
          '#f59e0b', // Amber (Amazon)
          '#ec4899', // Pink (Zepto)
          '#8b5cf6', // Violet (Blinkit)
          '#f97316', // Orange (Instamart)
          '#10b981', // Green (BigBasket)
          '#0284c7'  // Sky Blue (Retail)
        ],
        borderWidth: 1
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom' }
      }
    }
  });
  
  // 3. SKU margin comparisons
  if (charts.overviewSku) {
    charts.overviewSku.destroy();
  }
  
  const skuLabels = state.skus.map(s => s.name);
  const skuLandedCosts = state.skus.map(s => getLandedCostForSku(s));
  const skuWeights = state.skus.map(s => s.weight);
  
  charts.overviewSku = new Chart(ctxSku, {
    type: 'bar',
    data: {
      labels: skuLabels,
      datasets: [
        {
          label: 'Landed Cost / Pack (₹)',
          data: skuLandedCosts,
          backgroundColor: '#059669',
          borderRadius: 4
        },
        {
          label: 'Weight (g)',
          data: skuWeights,
          backgroundColor: '#38bdf8',
          borderRadius: 4
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { position: 'bottom' }
      }
    }
  });
}

function renderDecisionCharts() {
  const ctxChannelComp = document.getElementById('decisionChannelChart').getContext('2d');
  const ctxCapitalComp = document.getElementById('decisionCapitalChart').getContext('2d');
  
  // 1. Channel Net Margin comparison
  if (charts.decisionChannel) {
    charts.decisionChannel.destroy();
  }
  
  charts.decisionChannel = new Chart(ctxChannelComp, {
    type: 'bar',
    data: {
      labels: state.decisionChannels || [],
      datasets: [{
        label: 'Net Margin (%)',
        data: state.decisionChannelMargins || [],
        backgroundColor: [
          'rgba(245, 158, 11, 0.85)',
          'rgba(236, 72, 153, 0.85)',
          'rgba(139, 92, 246, 0.85)',
          'rgba(249, 115, 22, 0.85)',
          'rgba(16, 185, 129, 0.85)',
          'rgba(2, 132, 199, 0.85)'
        ],
        borderRadius: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          ticks: {
            callback: function(value) { return value + '%'; }
          }
        }
      }
    }
  });
  
  // 2. Working Capital breakdown
  if (charts.decisionCapital) {
    charts.decisionCapital.destroy();
  }
  
  charts.decisionCapital = new Chart(ctxCapitalComp, {
    type: 'bar',
    data: {
      labels: ['Inventory Value', 'Net Working Capital Needed'],
      datasets: [{
        label: 'Asset/Funding Level (₹)',
        data: [state.decisionInventoryVal || 0, state.decisionWcNeed || 0],
        backgroundColor: ['#10b981', '#ef4444'],
        borderRadius: 4
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          ticks: {
            callback: function(value) { return '₹' + value/1000 + 'k'; }
          }
        }
      }
    }
  });
}
