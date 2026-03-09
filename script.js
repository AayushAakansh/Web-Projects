document.addEventListener('DOMContentLoaded', () => {
    const calculateBtn = document.getElementById('calculate-btn');
    const resultsContainer = document.getElementById('results');
    
    // Inputs function to safely get value or 0
    const getVal = (id) => {
        const val = parseFloat(document.getElementById(id).value);
        return isNaN(val) ? 0 : val;
    };

    // Helper to calculate out of 100 from a 20 and 80 mark input
    const getSum = (id20, id80) => {
        const mark20 = getVal(id20);
        const mark80 = getVal(id80);
        return Math.min(100, mark20 + mark80); // Ensure individual subject sum doesn't magically exceed 100
    };

    // Keep subject totals updated in real-time
    const inputs = document.querySelectorAll('input[type="number"]');
    inputs.forEach(input => {
        input.addEventListener('input', updateSubjectTotals);
        
        // Ensure values stay within bounds visually during typing
        input.addEventListener('change', (e) => {
            let max = parseFloat(e.target.max);
            let val = parseFloat(e.target.value);
            if (val > max) e.target.value = max;
            if (val < 0) e.target.value = 0;
            updateSubjectTotals();
        });
    });

    function updateSubjectTotals() {
        // English: Avg of Lit and Lang out of 100
        const engLit = getSum('eng-lit-20', 'eng-lit-80');
        const engLang = getSum('eng-lang-20', 'eng-lang-80');
        const engAvg = (engLit + engLang) / 2;
        document.getElementById('eng-total').textContent = `Avg: ${engAvg.toFixed(2)} / 100`;

        // Mathematics
        const math = getSum('math-20', 'math-80');
        document.getElementById('math-total').textContent = `Total: ${math} / 100`;

        // Science: Avg of Phy, Chem, Bio
        const phy = getSum('phy-20', 'phy-80');
        const chem = getSum('chem-20', 'chem-80');
        const bio = getSum('bio-20', 'bio-80');
        const sciAvg = (phy + chem + bio) / 3;
        document.getElementById('sci-total').textContent = `Avg: ${sciAvg.toFixed(2)} / 100`;

        // Hindi
        const hin = getSum('hin-20', 'hin-80');
        document.getElementById('hin-total').textContent = `Total: ${hin} / 100`;

        // Social Science: Avg of Hist, Geo
        const hist = getSum('hist-20', 'hist-80');
        const geo = getSum('geo-20', 'geo-80');
        const sstAvg = (hist + geo) / 2;
        document.getElementById('sst-total').textContent = `Avg: ${sstAvg.toFixed(2)} / 100`;

        // Computer
        const comp = getSum('comp-20', 'comp-80');
        document.getElementById('comp-total').textContent = `Total: ${comp} / 100`;

        // Marathi
        const mar = getSum('mar-20', 'mar-80');
        document.getElementById('mar-total').textContent = `Total: ${mar} / 100`;
        
        return { engAvg, math, sciAvg, hin, sstAvg, comp, mar };
    }

    calculateBtn.addEventListener('click', () => {
        const marks = updateSubjectTotals();
        
        // Grand Total out of 700
        const totalMarks = marks.engAvg + marks.math + marks.sciAvg + marks.hin + marks.sstAvg + marks.comp + marks.mar;
        const percentage = (totalMarks / 700) * 100;

        document.getElementById('total-marks').innerHTML = `${totalMarks.toFixed(2)} <span class="denominator">/ 700</span>`;
        document.getElementById('percentage').textContent = `${percentage.toFixed(2)}%`;

        resultsContainer.classList.remove('hidden');
        
        // Smooth scroll to results block
        resultsContainer.scrollIntoView({ behavior: 'smooth', block: 'end' });
    });
});
