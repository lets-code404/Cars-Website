/* ===== EMI.JS — EMI calculator with visual pie chart breakdown ===== */
(function () {
  "use strict";

  const emiForm = document.getElementById("emiForm");
  const emiResult = document.getElementById("emiResult");

  if (!emiForm || !emiResult) return;

  emiForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const vehiclePrice = Number(document.getElementById("loanAmount")?.value || 0);
    const downPayment = Number(document.getElementById("downPayment")?.value || 0);
    const annualRate = Number(document.getElementById("interestRate")?.value || 0);
    const months = Number(document.getElementById("loanMonths")?.value || 1);

    const principal = Math.max(vehiclePrice - downPayment, 0);
    const monthlyRate = annualRate / 12 / 100;

    let emi = 0;
    if (monthlyRate === 0) {
      emi = principal / months;
    } else {
      const factor = Math.pow(1 + monthlyRate, months);
      emi = (principal * monthlyRate * factor) / (factor - 1);
    }

    const totalPayment = emi * months;
    const totalInterest = totalPayment - principal;
    const interestPct = totalPayment > 0 ? (totalInterest / totalPayment) * 100 : 0;
    const principalPct = 100 - interestPct;

    /* Conic gradient pie chart */
    const chartColor1 = "#38a2ff";
    const chartColor2 = "#ff3a52";

    emiResult.innerHTML = `
      <div style="font-size:1.25rem;font-weight:800;margin-bottom:0.2rem;">
        Monthly EMI: $${emi.toFixed(2)}
      </div>
      <p class="muted" style="margin-bottom:1rem;">Loan: $${principal.toLocaleString()} | Total: $${Math.round(totalPayment).toLocaleString()} | Interest: $${Math.round(totalInterest).toLocaleString()}</p>
      <div class="emi-visual">
        <div class="emi-chart" style="background: conic-gradient(${chartColor1} 0% ${principalPct}%, ${chartColor2} ${principalPct}% 100%);"></div>
        <div class="emi-breakdown">
          <div class="emi-breakdown-item">
            <span class="emi-breakdown-dot" style="background:${chartColor1};"></span>
            Principal: $${principal.toLocaleString()} (${principalPct.toFixed(1)}%)
          </div>
          <div class="emi-breakdown-item">
            <span class="emi-breakdown-dot" style="background:${chartColor2};"></span>
            Interest: $${Math.round(totalInterest).toLocaleString()} (${interestPct.toFixed(1)}%)
          </div>
        </div>
      </div>
    `;
  });
})();
